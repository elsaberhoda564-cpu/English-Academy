function startApp() {
    const landing = document.getElementById('landingPage');
    landing.style.transition = "0.7s";
    landing.style.opacity = "0";
    setTimeout(() => {
        landing.style.display = "none";
        document.getElementById('mainHeader').style.display = 'flex';
        document.getElementById('mainContent').style.display = 'block';
    }, 700);
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('show');
    document.getElementById('mainContent').classList.toggle('shift');
}

function toggleSection(el) {
    const list = el.nextElementSibling;
    list.style.display = (list.style.display === 'flex') ? 'none' : 'flex';
}

const lessonOrder = ['lesson1', 'lesson2', 'lesson3'];
let unlockedLessons = ['lesson1'];
let currentLesson = 0;

function showLesson(id) {
    if (!unlockedLessons.includes(id)) {
        alert('المستوى مغلق! اجتازي اختبار المستوى السابق أولاً 🔒');
        return;
    }
    document.getElementById('intro').style.display = 'none';
    document.getElementById('certificateArea').style.display = 'none';
    document.querySelectorAll('.lesson').forEach(l => l.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    currentLesson = lessonOrder.indexOf(id);
    document.getElementById('sidebar').classList.remove('show');
    document.getElementById('mainContent').classList.remove('shift');
}

function checkAnswer(selected, correct) {
    if (selected === correct) {
        alert("إجابة صحيحة! أحسنتِ يا رونق 🌟");
        const nextIdx = currentLesson + 1;
        if (nextIdx < lessonOrder.length) {
            unlockedLessons.push(lessonOrder[nextIdx]);
            showLesson(lessonOrder[nextIdx]);
        }
    } else {
        alert("إجابة خاطئة، حاولي مرة أخرى 🤔");
    }
}

function showCertificate() {
    document.querySelectorAll('.lesson').forEach(l => l.style.display = 'none');
    document.getElementById('certificateArea').style.display = 'block';
    document.getElementById('currentDate').innerText = new Date().toLocaleDateString('ar-EG');
}