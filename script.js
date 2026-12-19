const themeBtn = document.getElementById('theme-btn');
const bioText = document.getElementById('bio-text');

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        bioText.textContent = "تم تفعيل المظهر الليلي بنجاح باستخدام لغة JavaScript!";
    } else {
        bioText.textContent = "أقوم ببناء مواقع حديثة باستخدام جهاز Chromebook وبيئة GitHub Codespaces.";
    }
});