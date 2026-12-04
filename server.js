const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
const QRCode = require("qrcode");
const { Client, LocalAuth } = require("whatsapp-web.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ملف حفظ بيانات الـ API حتى لا تتغير عند إعادة التشغيل
const CONFIG_FILE = path.join(__dirname, "api-config.json");

function loadOrCreateApiConfig() {
  if (fs.existsSync(CONFIG_FILE)) {
    return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
  }
  const initial = {
    instanceId: "instance" + Math.floor(100000 + Math.random() * 900000),
    apiToken: "wa_" + crypto.randomBytes(12).toString("hex"),
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(initial, null, 2));
  return initial;
}

let apiConfig = loadOrCreateApiConfig();
let waStatus = "init";
let qrDataUrl = null;
let connectedPhone = null;

// البحث عن متصفح Chrome أو Edge على ويندوز أو لينكس
const browserPaths = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];
const executablePath = browserPaths.find((p) => fs.existsSync(p));

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
  },
});

client.on("qr", async (qr) => {
  qrDataUrl = await QRCode.toDataURL(qr);
  waStatus = "qr";
  console.log("QR جاهز للمسح في المتصفح!");
});

client.on("ready", () => {
  waStatus = "ready";
  qrDataUrl = null;
  connectedPhone = client.info.wid.user;
  console.log("تم ربط الواتساب بنجاح:", connectedPhone);
  console.log(`API URL: /api/${apiConfig.instanceId}/messages/chat`);
  console.log("Token:", apiConfig.apiToken);
});

client.on("disconnected", () => {
  waStatus = "init";
  connectedPhone = null;
  client.initialize();
});

// صفحة رئيسية للتأكد أن السيرفر يعمل
app.get("/", (req, res) => {
  res.send("WhatsApp API Server is running!");
});

// حالة الاتصال وبيانات الـ API
app.get("/status", (req, res) => {
  res.json({
    status: waStatus,
    qrDataUrl,
    phone: connectedPhone,
    instanceId: apiConfig.instanceId,
    apiToken: apiConfig.apiToken,
  });
});

// تجديد التوكن إذا أردت تغييره
app.post("/regenerate-token", (req, res) => {
  apiConfig.apiToken = "wa_" + crypto.randomBytes(12).toString("hex");
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(apiConfig, null, 2));
  res.json({ success: true, apiToken: apiConfig.apiToken });
});

// نقطة الـ API الرئيسية لإرسال الرسائل
app.post("/api/:instanceId/messages/chat", async (req, res) => {
  const { instanceId } = req.params;
  const token = req.body.token || req.query.token || req.headers["x-api-token"];
  const to = req.body.to;
  const body = req.body.body || req.body.message;

  if (instanceId !== apiConfig.instanceId) {
    return res.status(404).json({ sent: "false", error: "Instance ID غير صحيح" });
  }
  if (token !== apiConfig.apiToken) {
    return res.status(401).json({ sent: "false", error: "API Token غير صحيح" });
  }
  if (waStatus !== "ready") {
    return res.status(400).json({ sent: "false", error: "الجهاز غير متصل، امسح كود QR أولاً" });
  }
  if (!to || !body) {
    return res.status(400).json({ sent: "false", error: "يرجى إرسال الحقول المطلوبة: to و body" });
  }

  try {
    const chatId = String(to).replace(/[^0-9]/g, "") + "@c.us";
    const msg = await client.sendMessage(chatId, body);
    res.json({ sent: "true", message: "ok", id: msg.id.id });
  } catch (err) {
    res.status(500).json({ sent: "false", error: err.message });
  }
});

app.post("/logout", async (req, res) => {
  await client.logout();
  waStatus = "init";
  res.json({ success: true });
});

client.initialize();

app.listen(PORT, () => {
  console.log(`السيرفر يعمل على المنفذ: ${PORT}`);
});
