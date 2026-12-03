const express = require("express");
const cors = require("cors");
const QRCode = require("qrcode");
const { Client, LocalAuth } = require("whatsapp-web.js");

const app = express();
app.use(cors());
app.use(express.json());

let waStatus = "init";
let qrDataUrl = null;
let connectedPhone = null;

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { args: ["--no-sandbox"] },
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
  console.log("تم الربط بنجاح:", connectedPhone);
});

client.on("disconnected", () => {
  waStatus = "init";
  connectedPhone = null;
  client.initialize();
});

app.get("/status", (req, res) => {
  res.json({ status: waStatus, qrDataUrl, phone: connectedPhone });
});

app.post("/send-complaint", async (req, res) => {
  try {
    const { to, text } = req.body;
    const chatId = to.replace(/[^0-9]/g, "") + "@c.us";
    await client.sendMessage(chatId, text);
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

app.post("/logout", async (req, res) => {
  await client.logout();
  waStatus = "init";
  res.json({ success: true });
});

client.initialize();
app.listen(3000, () => console.log("السيرفر يعمل على http://localhost:3000"));