// code sign in

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // محاكاة عملية التسجيل
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = "Creating Account...";
    submitBtn.disabled = true;

    setTimeout(() => {
        console.log("User Registered:", { username, email, password });
        alert(`مرحباً ${username}! تم إنشاء حسابك بنجاح.`);
        
        // إعادة الزر لحالته الأصلية
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // يمكنك توجيهه لصفحة تسجيل الدخول هنا
        // window.location.href = "login.html";
    }, 1500);
});



















// code sign up

document.addEventListener('DOMContentLoaded', () => {
    // محاكاة تحديث شريط التقدم
    const progressFill = document.querySelector('.progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    
    // لنفرض أن التقدم حالياً هو 0% كما في الصورة
    let currentProgress = 0; 

    // دالة لتحديث التقدم برمجياً (يمكنك استدعاؤها عند إنهاء مهمة)
    function updateProgress(value) {
        progressFill.style.width = value + '%';
        progressPercent.innerText = value + '%';
    }

    // تجربة: اجعليها 0% كما في الصورة
    updateProgress(currentProgress);

    // تفاعل زر إضافة مهمة
    const addTaskBtn = document.querySelector('.btn-add-task');
    addTaskBtn.addEventListener('click', () => {
        const taskName = prompt("Enter your new task:");
        if (taskName) {
            alert("Task added: " + taskName);
            // هنا يمكنك إضافة كود لإضافة المهمة فعلياً للقائمة
        }
    });

    // تبديل الوضع الليلي (بسيط)
    const darkBtn = document.querySelector('.icon-btn');
    darkBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // ملاحظة: ستحتاجين لإضافة ستايل للـ dark-mode في CSS إذا أردتِ تفعيلها بالكامل
    });
});










// code dashboard


const modal = document.getElementById('taskModal');
const tasksList = document.getElementById('tasksList');
let tasks = [];

// عرض الـ Popup
function showPopup() {
    modal.style.display = 'flex';
}

// إخفاء الـ Popup
function hidePopup() {
    modal.style.display = 'none';
    document.getElementById('subjInput').value = '';
    document.getElementById('timeInput').value = '';
}

// إضافة المهمة ومعالجة البيانات
function addNewTask() {
    const subject = document.getElementById('subjInput').value;
    const time = document.getElementById('timeInput').value;
    const difficulty = document.getElementById('diffInput').value;

    if (subject === "" || time === "") {
        alert("من فضلك ادخلي كل البيانات!");
        return;
    }

    // إضافة المهمة للمصفوفة
    const taskObj = { subject, time, difficulty };
    tasks.push(taskObj);

    // تحديث الواجهة
    renderTasks();
    updateDashboard();
    hidePopup();
}

function renderTasks() {
    tasksList.innerHTML = "";
    document.getElementById('noTasksMsg').style.display = tasks.length > 0 ? 'none' : 'block';

    tasks.forEach(t => {
        const item = document.createElement('div');
        item.className = 'task-card';
        item.innerHTML = `
            <div>
                <strong style="display:block; font-size:16px;">${t.subject}</strong>
                <small style="color:#6b7280;">Duration: ${t.time}h | Level: ${t.difficulty}</small>
            </div>
            <span>📚</span>
        `;
        tasksList.appendChild(item);
    });
}

function updateDashboard() {
    const total = tasks.length;
    document.getElementById('totalTasksCount').innerText = total;
    
    // حساب شريط التقدم (بشكل افتراضي كل مهمة تزيد 25%)
    let progress = Math.min(total * 25, 100);
    document.getElementById('progressPercent').innerText = progress + "%";
    document.getElementById('barLabel').innerText = progress + "%";
    document.getElementById('mainBar').style.width = progress + "%";
}

// قفل الـ Popup لو ضغطي بره المربع
window.onclick = function(event) {
    if (event.target == modal) hidePopup();
}

















// code tool



// 🔥 ترجمة حقيقية باستخدام API مجاني
async function translateText() {
    let text = document.getElementById("inputText").value;

    if (!text) return alert("اكتب نص الاول");

    let url = "https://api.mymemory.translated.net/get?q=" + text + "&langpair=ar|en";

    try {
        let res = await fetch(url);
        let data = await res.json();

        document.getElementById("outputText").value =
            data.responseData.translatedText;

    } catch {
        alert("في مشكلة في الترجمة");
    }
}


// 🔥 Quotes API
async function getQuote() {
    try {
        let res = await fetch("https://api.quotable.io/random");
        let data = await res.json();

        document.getElementById("quoteText").innerText =
            `"${data.content}" — ${data.author}`;

    } catch {
        document.getElementById("quoteText").innerText =
            "Stay focused and never give up 💪";
    }
}















// code timer



let time = 1500; // 25 دقيقة
let timer;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  document.getElementById("time").innerText =
    minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    time--;
    updateDisplay();

    if (time <= 0) {
      clearInterval(timer);
      alert("Time's up! ⏰");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  time = 1500;
  updateDisplay();
}





