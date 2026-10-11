const textarea = document.querySelector("#note-text");
const charCount = document.querySelector("#char-count");
const wordCount = document.querySelector("#word-count");
const clearBtn = document.querySelector("#clear-btn");
const themeToggle = document.querySelector("#theme-toggle");

const LIMIT = 200;
const WARN_AT = 180;
const DRAFT_KEY = "day4-draft";
const THEME_KEY = "day4-theme";

function updateCounts() {
  const text = textarea.value;
  const len = text.length;

  // Character counter
  charCount.textContent = `${len} / ${LIMIT} characters`;

  // Reset classes then apply warning/over
  charCount.classList.remove("warning", "over");
  if (len > LIMIT) {
    charCount.classList.add("over");
  } else if (len > WARN_AT) {
    charCount.classList.add("warning");
  }

  // Word counter - split on whitespace
  const trimmed = text.trim();
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  wordCount.textContent = `${words} ${words === 1 ? "word" : "words"}`;
}

function saveDraft() {
  localStorage.setItem(DRAFT_KEY, textarea.value);
}

function clearAll() {
  textarea.value = "";
  localStorage.removeItem(DRAFT_KEY);
  updateCounts();
  textarea.focus();
}

function loadDraft() {
  const saved = localStorage.getItem(DRAFT_KEY);
  if (saved !== null) {
    textarea.value = saved;
  }
}

function loadTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "Dark mode";
  }
}

// 1. Load saved data on page load
loadDraft();
loadTheme();
updateCounts();

// 2. Save + count on every keystroke
textarea.addEventListener("input", () => {
  updateCounts();
  saveDraft();
});

// 3. Clear button
clearBtn.addEventListener("click", () => {
  clearAll();
});

// 4. Escape key inside textarea clears it
textarea.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    clearAll();
  }
});

// 5. Theme toggle
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  if (isDark) {
    localStorage.setItem(THEME_KEY, "dark");
    themeToggle.textContent = "Light mode";
  } else {
    localStorage.setItem(THEME_KEY, "light");
    themeToggle.textContent = "Dark mode";
  }
});