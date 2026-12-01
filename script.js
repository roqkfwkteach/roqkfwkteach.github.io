const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const toast = document.querySelector(".toast");
const themeColor = document.querySelector('meta[name="theme-color"]');

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "어두운 테마로 전환" : "밝은 테마로 전환");
  themeLabel.textContent = isLight ? "어둡게" : "테마";
  themeColor.setAttribute("content", isLight ? "#f5f7fa" : "#0a192f");
});

const copyButton = document.querySelector(".copy-button");
let toastTimeout;

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      toast.textContent = "핵심 문장을 복사했어요.";
    } catch (error) {
      toast.textContent = "복사할 수 없어요. 문장을 직접 선택해 주세요.";
    }

    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  });
}
