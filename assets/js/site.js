// digitalpetri.com: progressive enhancements only. The page is complete without this script.

const copyStatus = document.getElementById("copy-status");

// Copy buttons stay hidden unless the Clipboard API is available (it needs a secure context).
if (navigator.clipboard) {
  for (const button of document.querySelectorAll("button[data-copy]")) {
    const label = button.textContent;
    let timer;

    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(timer);

      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied";
        button.dataset.state = "done";
        copyStatus.textContent = `Copied ${button.dataset.copy}`;
      } catch {
        delete button.dataset.state;
        button.textContent = "Selected";
        copyStatus.textContent = "Copy failed. The text is selected for you to copy.";
        selectValueOf(button);
      }

      timer = setTimeout(() => {
        button.textContent = label;
        delete button.dataset.state;
      }, 1800);
    });
  }
}

function selectValueOf(button) {
  const code = button.parentElement.querySelector("code");
  const range = document.createRange();

  range.selectNodeContents(code);
  getSelection().removeAllRanges();
  getSelection().addRange(range);
}

for (const year of document.querySelectorAll("[data-year]")) {
  year.textContent = new Date().getFullYear();
}
