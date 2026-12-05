/* =========================================
   موقع جماهير النادي الأهلي - ملف الجافاسكربت الرئيسي
   External JavaScript file used by all pages
   ========================================= */


/* ---------- 1. رسالة ترحيب (زر الصفحة الرئيسية) ---------- */
function welcomeFan() {
    alert("أهلاً وسهلاً بك في موقع جماهير النادي الأهلي! يلا يا أهلي!");
}


/* ---------- 2. تنظيف المدخلات (Basic sanitization) ----------
   نحذف الرموز < و > حتى لا يكتب أحد كود HTML أو Script داخل النماذج */
function cleanInput(text) {
    text = text.trim();
    text = text.replace(/</g, "");
    text = text.replace(/>/g, "");
    return text;
}


/* ---------- 3. التحقق من نموذج تسجيل الدخول ---------- */
function validateLogin() {
    var username = cleanInput(document.getElementById("username").value);
    var password = document.getElementById("password").value;
    var message = document.getElementById("loginError");

    // اسم المستخدم: من 4 إلى 15 حرف إنجليزي أو رقم فقط
    var userPattern = /^[A-Za-z0-9]{4,15}$/;

    if (username == "") {
        message.innerHTML = "الرجاء إدخال اسم المستخدم.";
        return false;
    }
    if (!userPattern.test(username)) {
        message.innerHTML = "اسم المستخدم يجب أن يكون من 4 إلى 15 حرف إنجليزي أو رقم (بدون مسافات أو رموز).";
        return false;
    }
    if (password == "") {
        message.innerHTML = "الرجاء إدخال كلمة المرور.";
        return false;
    }
    if (password.length < 6) {
        message.innerHTML = "كلمة المرور يجب ألا تقل عن 6 خانات.";
        return false;
    }

    message.innerHTML = "";
    alert("تم تسجيل الدخول بنجاح! مرحباً " + username);
    return true;   // يتم إرسال النموذج
}


/* ---------- 4. التحقق من نموذج تسجيل المشجعين ---------- */
function validateRegister() {
    var fullname = cleanInput(document.getElementById("fullname").value);
    var email    = cleanInput(document.getElementById("email").value);
    var phone    = cleanInput(document.getElementById("phone").value);
    var age      = document.getElementById("age").value;
    var city     = document.getElementById("city").value;
    var pass1    = document.getElementById("regPassword").value;
    var pass2    = document.getElementById("confirmPassword").value;
    var terms    = document.getElementById("terms").checked;
    var message  = document.getElementById("regError");

    // الاسم: حروف عربية أو إنجليزية ومسافات فقط
    var namePattern  = /^[A-Za-z؀-ۿ ]{3,40}$/;
    var emailPattern = /^[^ @]+@[^ @]+\.[a-z]{2,}$/i;
    var phonePattern = /^05[0-9]{8}$/;          // جوال سعودي: 05XXXXXXXX

    // نتأكد أن المستخدم اختار نوع العضوية (radio)
    var membership = document.getElementsByName("membership");
    var memberChosen = false;
    for (var i = 0; i < membership.length; i++) {
        if (membership[i].checked) {
            memberChosen = true;
        }
    }

    if (!namePattern.test(fullname)) {
        message.innerHTML = "الاسم يجب أن يكون من 3 إلى 40 حرف (بدون أرقام أو رموز).";
        return false;
    }
    if (!emailPattern.test(email)) {
        message.innerHTML = "الرجاء إدخال بريد إلكتروني صحيح.";
        return false;
    }
    if (!phonePattern.test(phone)) {
        message.innerHTML = "رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام.";
        return false;
    }
    if (age == "" || age < 10 || age > 90) {
        message.innerHTML = "العمر يجب أن يكون بين 10 و 90.";
        return false;
    }
    if (city == "") {
        message.innerHTML = "الرجاء اختيار المدينة.";
        return false;
    }
    if (!memberChosen) {
        message.innerHTML = "الرجاء اختيار نوع العضوية.";
        return false;
    }
    if (pass1.length < 6) {
        message.innerHTML = "كلمة المرور يجب ألا تقل عن 6 خانات.";
        return false;
    }
    if (pass1 != pass2) {
        message.innerHTML = "كلمتا المرور غير متطابقتين.";
        return false;
    }
    if (!terms) {
        message.innerHTML = "يجب الموافقة على أنظمة النادي.";
        return false;
    }

    message.innerHTML = "";
    alert("شكراً " + fullname + "! تم تسجيلك في رابطة مشجعي الأهلي.");
    return true;
}


/* ---------- 5. التحقق من نموذج التواصل ---------- */
function validateContact() {
    var name    = cleanInput(document.getElementById("cname").value);
    var email   = cleanInput(document.getElementById("cemail").value);
    var subject = document.getElementById("subject").value;
    var text    = cleanInput(document.getElementById("message").value);
    var error   = document.getElementById("contactError");

    var emailPattern = /^[^ @]+@[^ @]+\.[a-z]{2,}$/i;

    if (name.length < 3) {
        error.innerHTML = "الرجاء كتابة الاسم (3 حروف على الأقل).";
        return false;
    }
    if (!emailPattern.test(email)) {
        error.innerHTML = "الرجاء إدخال بريد إلكتروني صحيح.";
        return false;
    }
    if (subject == "") {
        error.innerHTML = "الرجاء اختيار موضوع الرسالة.";
        return false;
    }
    if (text.length < 10) {
        error.innerHTML = "الرسالة يجب ألا تقل عن 10 حروف.";
        return false;
    }

    error.innerHTML = "";
    alert("شكراً " + name + "، تم إرسال رسالتك بنجاح!");
    return true;
}


/* ---------- 6. محاكاة النتيجة المباشرة (صفحة النتائج المباشرة) ---------- */
var homeGoals = 1;
var awayGoals = 0;
var minute = 63;
var timer;

function startLiveMatch() {
    // تشغيل الدالة updateMatch كل ثانيتين
    timer = setInterval(updateMatch, 2000);
}

function updateMatch() {
    minute = minute + 1;
    document.getElementById("minute").innerHTML = minute + "'";

    // فرصة عشوائية لتسجيل هدف
    var chance = Math.random();
    if (chance < 0.08) {
        homeGoals = homeGoals + 1;
        addEvent("الدقيقة " + minute + ": هدددف! الأهلي يسجل!");
    } else if (chance < 0.13) {
        awayGoals = awayGoals + 1;
        addEvent("الدقيقة " + minute + ": هدف لنادي الاتحاد.");
    }

    document.getElementById("score").innerHTML = homeGoals + " - " + awayGoals;

    // نهاية المباراة عند الدقيقة 90
    if (minute >= 90) {
        clearInterval(timer);
        document.getElementById("minute").innerHTML = "نهاية المباراة";
        document.getElementById("liveTag").style.display = "none";
        addEvent("النتيجة النهائية: الأهلي " + homeGoals + " - " + awayGoals + " الاتحاد");
    }
}

function addEvent(text) {
    var list = document.getElementById("events");
    var item = document.createElement("li");
    item.innerHTML = text;
    list.appendChild(item);
}


/* ---------- 7. قراءة جدول الترتيب من XML (صفحة الترتيب) ---------- */
function loadStandings() {
    var xmlText = document.getElementById("xmlData").textContent;
    var parser = new DOMParser();
    var xmlDoc = parser.parseFromString(xmlText, "text/xml");

    var teams = xmlDoc.getElementsByTagName("team");
    var rows = "";

    for (var i = 0; i < teams.length; i++) {
        var name   = teams[i].getElementsByTagName("name")[0].textContent;
        var played = Number(teams[i].getElementsByTagName("played")[0].textContent);
        var won    = Number(teams[i].getElementsByTagName("won")[0].textContent);
        var drawn  = Number(teams[i].getElementsByTagName("drawn")[0].textContent);
        var lost   = Number(teams[i].getElementsByTagName("lost")[0].textContent);
        var points = won * 3 + drawn;          // حساب النقاط بالجافاسكربت

        rows += "<tr><td>" + (i + 1) + "</td><td>" + name + "</td><td>" + played +
                "</td><td>" + won + "</td><td>" + drawn + "</td><td>" + lost +
                "</td><td><b>" + points + "</b></td></tr>";
    }

    document.getElementById("standingsBody").innerHTML = rows;
}


/* ---------- 8. العد التنازلي للمباراة القادمة (صفحة الجدول) ---------- */
function showCountdown() {
    var matchDate = new Date("2026-12-20T20:00:00");
    var now = new Date();
    var diff = matchDate - now;

    if (diff <= 0) {
        document.getElementById("countdown").innerHTML = "بدأت المباراة!";
        return;
    }

    var days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours   = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((diff / (1000 * 60)) % 60);
    var seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("countdown").innerHTML =
        days + " يوم " + hours + " ساعة " + minutes + " دقيقة " + seconds + " ثانية";
}


/* ---------- 9. معرض الصور: إظهار وصف الصورة ---------- */
function showCaption(text) {
    document.getElementById("caption").innerHTML = text;
}
