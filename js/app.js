//模式切换
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

//LocalStorage读取
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    html.classList.add('dark');
    themeToggle.textContent = "🌞";

} else {
    themeToggle.textContent = "🌛";
}

//点击切换
themeToggle.addEventListener("click", () => {
    if (html.classList.contains("dark")) {
        //切换到浅色
        html.classList.remove('dark');
        themeToggle.textContent = "🌛";
        localStorage.setItem('theme', 'light');
    } else {
        //切换到深色模式
        html.classList.add('dark');
        themeToggle.textContent = "🌞";
        localStorage.setItem('theme', 'dark');
    }
})