// 1. 找到那个按钮
const toggleButton = document.getElementById("dark-mode-toggle");

// 2. 监听按钮的点击事件
toggleButton.addEventListener("click", function () {
  // 3. 在 <body> 标签上切换 .dark-mode 这个 class
  document.body.classList.toggle("dark-mode");

  // 4. (可选) 更改按钮图标
  if (document.body.classList.contains("dark-mode")) {
    toggleButton.textContent = "☀️"; // 切换为太阳图标
  } else {
    toggleButton.textContent = "🌙"; // 切换为月亮图标
  }
});
