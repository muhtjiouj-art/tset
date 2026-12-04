<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ربط الشكاوى بالواتساب (QR مباشر)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet" />

  <style>
    :root {
      --bg-page: #f4f6f9;
      --bg-white: #ffffff;
      --text-main: #2d3436;
      --text-muted: #636e72;
      --border: #e5e7eb;
      --brand: #14b886;
      --brand-dark: #0f966c;
      --danger-bg: #f9d6dc;
      --danger-border: #eeb4be;
      --red: #e53935;
      --green: #4caf50;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Cairo", Tahoma, Arial, sans-serif;
      background: var(--bg-page);
      color: var(--text-main);
      direction: rtl;
      min-height: 100vh;
    }

    .navbar {
      background: var(--bg-white);
      height: 60px;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--brand);
      font-weight: 700;
      font-size: 20px;
      text-decoration: none;
    }

    .nav-tabs { display: flex; gap: 8px; flex-wrap: wrap; }

    .nav-tab {
      border: none;
      background: #f1f3f5;
      color: var(--text-main);
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 700;
      padding: 7px 14px;
      border-radius: 6px;
      cursor: pointer;
    }

    .nav-tab.active { background: var(--brand); color: #fff; }

    .container { max-width: 1050px; margin: 28px auto; padding: 0 18px; }

    .section { display: none; }
    .section.active { display: block; }

    .card {
      background: var(--bg-white);
      border: 1px solid var(--border);
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
      overflow: hidden;
      margin-bottom: 22px;
    }

    .card-header {
      padding: 16px 22px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .card-header h2 { font-size: 17px; font-weight: 700; }
    .card-body { padding: 22px; }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
    }

    .form-group { margin-bottom: 16px; }
    .form-group label { display: block; font-size: 14px; font-weight: 700; margin-bottom: 6px; }

    .form-control {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-family: inherit;
      font-size: 14px;
    }
    .form-control:focus { outline: none; border-color: var(--brand); }
    textarea.form-control { min-height: 110px; resize: vertical; }

    .btn {
      border: none;
      border-radius: 6px;
      padding: 10px 18px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 700;
      color: #fff;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .btn-green { background: var(--green); }
    .btn-green:hover { background: #43a047; }
    .btn-red { background: var(--red); }

    /* صندوق الـ QR */
    .qr-box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 28px;
    }

    .qr-frame {
      width: 240px;
      height: 240px;
      border: 2px dashed #cbd5e1;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8fafc;
      text-align: center;
      padding: 14px;
      flex-shrink: 0;
    }

    .qr-frame img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 8px;
    }

    .qr-steps { flex: 1; min-width: 260px; }
    .qr-steps h3 { margin-bottom: 12px; font-size: 17px; }
    .qr-steps ol { padding-right: 20px; line-height: 2; color: #374151; font-size: 14.5px; }

    .alert {
      padding: 12px 16px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 18px;
    }
    .alert-success { background: #e6f9f2; color: #0e7c58; border: 1px solid #b5ebd7; }
    .alert-danger { background: var(--danger-bg); color: #7f1d1d; border: 1px solid var(--danger-border); }

    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 4px;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
    }
    .badge-green { background: #2e7d32; }
    .badge-red { background: var(--red); }

    table { width: 100%; border-collapse: collapse; text-align: right; }
    thead th { background: #f8f9fa; padding: 12px 14px; border-bottom: 1px solid var(--border); }
    tbody td { padding: 12px 14px; border-bottom: 1px solid var(--border); font-size: 14px; }

    .toast {
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: #222;
      color: #fff;
      padding: 12px 20px;
      border-radius: 6px;
      font-size: 14px;
      opacity: 0;
      pointer-events: none;
      transition: 0.3s;
      z-index: 500;
    }
    .toast.show { opacity: 1; }
  </style>
</head>
<body>

  <header class="navbar">
    <a href="#" class="brand">📲 نظام الشكاوى - واتساب مباشر</a>
    <div class="nav-tabs">
      <button class="nav-tab active" data-tab="qr">📷 مسح QR والربط</button>
      <button class="nav-tab" data-tab="complaint">📝 نموذج الشكوى</button>
      <button class="nav-tab" data-tab="logs">📋 السجل (<span id="logsCount">0</span>)</button>
    </div>
  </header>

  <main class="container">

    <!-- تبويب مسح QR -->
    <section id="tab-qr" class="section active">
      <div id="serverStatusAlert"></div>

      <div class="card">
        <div class="card-header">
          <h2>ربط الواتساب عبر مسح كود QR</h2>
          <span id="connBadge" class="badge badge-red">غير متصل</span>
        </div>
        <div class="card-body">
          <div class="qr-box">
            <div class="qr-frame" id="qrFrame">
              <span style="color:#64748b; font-size:13.5px;">جاري الاتصال بالسيرفر المحلي...</span>
            </div>

            <div class="qr-steps">
              <h3>خطوات الربط السريع من هاتفك:</h3>
              <ol>
                <li>افتح تطبيق <strong>واتساب</strong> على هاتفك.</li>
                <li>اضغط على <strong>القائمة (⋮)</strong> أو <strong>الإعدادات</strong> ثم اختر <strong>الأجهزة المرتبطة</strong>.</li>
                <li>اضغط على <strong>ربط جهاز</strong> ووجّه الكاميرا نحو الكود الظاهر هنا.</li>
              </ol>

              <div class="form-group" style="margin-top:16px;">
                <label>رقم الواتساب الذي سيستقبل الشكاوى (بالكود الدولي):</label>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <input type="text" id="receiverPhone" class="form-control" style="max-width:260px;" placeholder="مثال: 201000000000" />
                  <button class="btn btn-green" onclick="savePhone()">حفظ الرقم</button>
                  <button class="btn btn-red" id="logoutBtn" style="display:none;" onclick="logoutWa()">تسجيل الخروج</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- تبويب نموذج الشكوى -->
    <section id="tab-complaint" class="section">
      <div class="card">
        <div class="card-header">
          <h2>إرسال شكوى (تصل للواتساب المربوط تلقائياً)</h2>
        </div>
        <div class="card-body">
          <form id="complaintForm">
            <div class="form-grid">
              <div class="form-group">
                <label>اسم العميل *</label>
                <input type="text" id="cName" class="form-control" placeholder="أحمد محمد" required />
              </div>
              <div class="form-group">
                <label>رقم الهاتف *</label>
                <input type="tel" id="cPhone" class="form-control" placeholder="01012345678" required />
              </div>
            </div>

            <div class="form-group">
              <label>تفاصيل الشكوى *</label>
              <textarea id="cMessage" class="form-control" placeholder="اكتب الشكوى هنا..." required></textarea>
            </div>

            <button type="submit" class="btn btn-green" id="sendBtn">📲 إرسال الشكوى للواتساب</button>
          </form>
        </div>
      </div>
    </section>

    <!-- تبويب السجل -->
    <section id="tab-logs" class="section">
      <div class="card">
        <div class="card-header">
          <h2>سجل الشكاوى</h2>
        </div>
        <div style="overflow-x:auto;">
          <table>
            <thead>
              <tr>
                <th>الوقت</th>
                <th>الاسم</th>
                <th>الهاتف</th>
                <th>الشكوى</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody id="logsBody"></tbody>
          </table>
        </div>
      </div>
    </section>

  </main>

  <div class="toast" id="toast"></div>

  <script>
const API_URL = "https://muhtjiouj-art.github.io/tset/server.js";
    let isWaReady = false;
    let receiverPhone = localStorage.getItem("receiverPhone") || "201000000000";
    let logs = JSON.parse(localStorage.getItem("wa_qr_logs")) || [];

    document.getElementById("receiverPhone").value = receiverPhone;

    // التبديل بين التبويبات
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      });
    });

    // فحص حالة الواتساب وكود QR من السيرفر كل ثانيتين
    async function checkStatus() {
      const qrFrame = document.getElementById("qrFrame");
      const badge = document.getElementById("connBadge");
      const alertBox = document.getElementById("serverStatusAlert");
      const logoutBtn = document.getElementById("logoutBtn");

      try {
        const res = await fetch(`${API_URL}/status`);
        const data = await res.json();

        if (data.status === "ready") {
          isWaReady = true;
          badge.className = "badge badge-green";
          badge.textContent = "متصل بنجاح";
          logoutBtn.style.display = "inline-flex";
          qrFrame.innerHTML = `<div style="color:#0e7c58; font-weight:700;">✅ تم الربط بنجاح!<br><small dir="ltr">+${data.phone || ""}</small></div>`;
          alertBox.innerHTML = `<div class="alert alert-success">✅ واتساب متصل الآن! أي شكوى يتم إرسالها ستصل فوراً للرقم +${receiverPhone}</div>`;
        } else if (data.status === "qr" && data.qrDataUrl) {
          isWaReady = false;
          badge.className = "badge badge-red";
          badge.textContent = "بانتظار المسح";
          logoutBtn.style.display = "none";
          qrFrame.innerHTML = `<img src="${data.qrDataUrl}" alt="WhatsApp QR Code" />`;
          alertBox.innerHTML = `<div class="alert alert-danger">📷 امسح كود الـ QR بهاتفك لإتمام الربط.</div>`;
        } else {
          isWaReady = false;
          qrFrame.innerHTML = `<span style="color:#64748b;">جاري تجهيز كود QR من واتساب...</span>`;
          alertBox.innerHTML = "";
        }
      } catch (e) {
        isWaReady = false;
        badge.className = "badge badge-red";
        badge.textContent = "السيرفر متوقف";
        logoutBtn.style.display = "none";
        qrFrame.innerHTML = `<span style="color:#b91c1c; font-size:13px;">شغّل ملف <b>server.js</b> لكي يظهر كود QR الحقيقي هنا.</span>`;
        alertBox.innerHTML = `<div class="alert alert-danger">⚠️ السيرفر المحلي غير شغال. شغّل <code>node server.js</code> ليتم توليد QR واتساب حقيقي.</div>`;
      }
    }

    // إرسال الشكوى
    document.getElementById("complaintForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const phone = document.getElementById("cPhone").value.trim();
      const message = document.getElementById("cMessage").value.trim();

      const text = `📩 *شكوى جديدة*\n👤 *الاسم:* ${name}\n📞 *الهاتف:* ${phone}\n📝 *التفاصيل:*\n${message}`;

      let statusLabel = "";
      if (isWaReady) {
        try {
          const res = await fetch(`${API_URL}/send-complaint`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ to: receiverPhone, text }),
          });
          const result = await res.json();
          if (result.success) {
            statusLabel = "تم الإرسال تلقائياً";
            showToast("✅ وصلت الشكوى على الواتساب بنجاح!");
          } else {
            statusLabel = "فشل الإرسال";
            showToast("خطأ: " + result.error);
          }
        } catch {
          statusLabel = "خطأ في السيرفر";
          showToast("تعذر الاتصال بالسيرفر");
        }
      } else {
        // خيار احتياطي إذا لم تشغّل السيرفر
        window.open(`https://wa.me/${receiverPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`, "_blank");
        statusLabel = "تم التوجيه لواتساب";
        showToast("تم فتح واتساب مباشرة (السيرفر غير متصل)");
      }

      logs.unshift({
        time: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
        name,
        phone,
        message,
        statusLabel,
      });
      localStorage.setItem("wa_qr_logs", JSON.stringify(logs));
      renderLogs();
      document.getElementById("complaintForm").reset();
    });

    function savePhone() {
      receiverPhone = document.getElementById("receiverPhone").value.trim();
      localStorage.setItem("receiverPhone", receiverPhone);
      showToast("تم حفظ رقم استقبال الشكاوى");
    }

    async function logoutWa() {
      await fetch(`${API_URL}/logout`, { method: "POST" });
      showToast("تم تسجيل الخروج، سيظهر QR جديد خلال لحظات");
    }

    function renderLogs() {
      document.getElementById("logsCount").textContent = logs.length;
      const body = document.getElementById("logsBody");
      body.innerHTML = logs.length
        ? logs.map(l => `<tr><td>${l.time}</td><td>${l.name}</td><td>${l.phone}</td><td>${l.message}</td><td>${l.statusLabel}</td></tr>`).join("")
        : `<tr><td colspan="5" style="text-align:center; padding:24px; color:#777;">لا توجد شكاوى بعد.</td></tr>`;
    }

    function showToast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 3000);
    }

    renderLogs();
    checkStatus();
    setInterval(checkStatus, 2500);
  </script>
</body>
</html>
