const button = document.querySelector<HTMLButtonElement>("[data-color-mode]");

if (button) {
  button.hidden = false;
  button.addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // 저장할 수 없는 환경에서는 현재 페이지에만 적용합니다.
    }
  });
}
