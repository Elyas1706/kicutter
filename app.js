const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const chooseFile = document.getElementById("chooseFile");
const promptInput = document.getElementById("prompt");
const promptForm = document.getElementById("promptForm");
const workspace = document.getElementById("workspace");
const processing = document.getElementById("processing");
const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");
const progressLabel = document.getElementById("progressLabel");
const processingTitle = document.getElementById("processingTitle");
const processingSubtitle = document.getElementById("processingSubtitle");
const toast = document.getElementById("toast");

let progressTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3000);
}

function startProcessing(name = "Neues Projekt") {
  workspace.hidden = true;
  processing.hidden = false;
  processingTitle.textContent = "Dein Video wird optimiert";
  processingSubtitle.textContent = "Sprache, Pausen und Highlights werden analysiert...";
  progressBar.style.width = "18%";
  progressPercent.textContent = "18%";
  progressLabel.textContent = "Szenen analysieren";

  let progress = 18;
  const labels = [
    [18, "Szenen analysieren"],
    [42, "Sprache erkennen"],
    [67, "Highlights auswählen"],
    [84, "Untertitel erstellen"],
    [100, "Finale exportieren"]
  ];

  window.clearInterval(progressTimer);
  progressTimer = window.setInterval(() => {
    progress = Math.min(progress + Math.ceil(Math.random() * 8), 100);
    progressBar.style.width = `${progress}%`;
    progressPercent.textContent = `${progress}%`;
    const current = [...labels].reverse().find(([threshold]) => progress >= threshold);
    if (current) progressLabel.textContent = current[1];

    if (progress >= 100) {
      window.clearInterval(progressTimer);
      processingTitle.textContent = "Dein Video ist bereit";
      processingSubtitle.textContent = `${name} wurde erfolgreich erstellt.`;
      progressLabel.textContent = "Export abgeschlossen";
      showToast("KI-Bearbeitung abgeschlossen");
    }
  }, 650);
}

chooseFile.addEventListener("click", () => fileInput.click());
dropzone.addEventListener("click", (event) => {
  if (event.target !== chooseFile) fileInput.click();
});

fileInput.addEventListener("change", () => {
  if (!fileInput.files.length) return;
  const file = fileInput.files[0];
  startProcessing(file.name);
});

["dragenter", "dragover"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.add("dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.remove("dragging");
  });
});

dropzone.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  if (!file) return;
  if (!file.type.startsWith("video/")) {
    showToast("Bitte lade eine Videodatei hoch");
    return;
  }
  startProcessing(file.name);
});

promptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const prompt = promptInput.value.trim();
  if (!prompt) {
    showToast("Beschreibe zuerst dein gewünschtes Video");
    promptInput.focus();
    return;
  }
  startProcessing("KI-generiertes Video");
});

document.getElementById("magicPrompt").addEventListener("click", () => {
  const suggestions = [
    "Erstelle aus dem Video einen spannenden 60-Sekunden-Promo mit schnellen Schnitten, Untertiteln und einem starken Call-to-Action.",
    "Finde die besten Gesprächsstellen und erstelle daraus mehrere kurze Highlights für Social Media.",
    "Entferne lange Pausen, füge Untertitel hinzu und optimiere das Video für TikTok im 9:16-Format.",
    "Erstelle einen dynamischen Produktclip mit prägnanten Textkarten und harmonischen Übergängen."
  ];
  promptInput.value = suggestions[Math.floor(Math.random() * suggestions.length)];
  promptInput.focus();
});

document.getElementById("backButton").addEventListener("click", () => {
  window.clearInterval(progressTimer);
  processing.hidden = true;
  workspace.hidden = false;
});

document.getElementById("cancelButton").addEventListener("click", () => {
  window.clearInterval(progressTimer);
  processing.hidden = true;
  workspace.hidden = false;
  showToast("Bearbeitung abgebrochen");
});

document.getElementById("newProject").addEventListener("click", () => {
  window.clearInterval(progressTimer);
  processing.hidden = true;
  workspace.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  dropzone.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelectorAll(".nav-item[data-page]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");
    const page = item.dataset.page;
    if (page === "editor") {
      showToast("Editor geöffnet");
    } else if (page === "projects") {
      showToast("Alle Projekte werden geladen");
      document.getElementById("projectsGrid").scrollIntoView({ behavior: "smooth" });
    } else {
      showToast("Vorlagen werden geladen");
    }
  });
});

document.getElementById("viewAll").addEventListener("click", () => {
  showToast("Alle Projekte werden geladen");
});

document.getElementById("helpBtn").addEventListener("click", () => {
  showToast("Support-Center wird geöffnet");
});

document.querySelectorAll(".project-card").forEach((card) => {
  card.querySelector(".play-button").addEventListener("click", (event) => {
    event.stopPropagation();
    showToast(`${card.dataset.project} wird abgespielt`);
  });
  card.querySelector(".card-menu").addEventListener("click", () => {
    showToast("Projektoptionen");
  });
});
