const form = document.querySelector("#finder-form");
const panels = [...document.querySelectorAll(".step-panel")];
const stepLabel = document.querySelector("#step-label");
const stepName = document.querySelector("#step-name");
const progressBar = document.querySelector("#progress-bar");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const resultPanel = document.querySelector("#result-panel");
const challengeField = document.querySelector("#challenge");
const characterCount = document.querySelector("#character-count");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");

const stepNames = ["Your goal", "Your stage", "A little context"];
const recommendations = {
  automation: {
    title: "Make the busywork work for you.",
    primary: "AI automation",
    secondary: "Custom software and systems integration",
    reason: "Start by mapping one repetitive workflow and exploring where an AI agent or automation can safely remove manual effort."
  },
  software: {
    title: "Turn your product idea into a plan.",
    primary: "Custom software development",
    secondary: "Product strategy and cloud infrastructure",
    reason: "Start with the product's most important user need, then shape a focused first release that can grow with your team."
  },
  cloud: {
    title: "Build a stronger foundation for growth.",
    primary: "Cloud and backend systems",
    secondary: "Legacy modernization and data systems",
    reason: "Start by identifying the bottleneck in your current systems, then prioritize a scalable and resilient path forward."
  },
  marketing: {
    title: "Make every digital touchpoint count.",
    primary: "Digital marketing and technical SEO",
    secondary: "CRM automation and funnel optimization",
    reason: "Start by finding the biggest gap between reaching the right people and helping them take the next step."
  }
};

const stageDescriptions = {
  exploring: "A discovery conversation can help turn the opportunity into a clear set of options.",
  planning: "A focused planning session can help turn your direction into a practical roadmap.",
  growing: "A delivery conversation can help align the right team and first milestone."
};

let currentStep = 0;
let projectBrief = "";

function selectedValue(name) {
  return form.querySelector(`input[name="${name}"]:checked`)?.value;
}

function showStep(step) {
  currentStep = step;
  panels.forEach((panel, index) => {
    panel.hidden = index !== step;
  });
  stepLabel.innerHTML = `STEP 0${step + 1} <span>OF 03</span>`;
  stepName.textContent = stepNames[step];
  progressBar.style.width = `${((step + 1) / panels.length) * 100}%`;
  backButton.hidden = step === 0;
  nextButton.textContent = step === panels.length - 1 ? "See my starting point →" : "Continue →";
  nextButton.setAttribute("aria-label", step === panels.length - 1 ? "See my recommended starting point" : "Continue to next step");
  panels[step].querySelector("input, textarea")?.focus({ preventScroll: true });
}

function createBrief(goal, stage, challenge) {
  const recommendation = recommendations[goal];
  const contextLine = challenge ? `\nContext: ${challenge}` : "";
  return `I'm interested in ${recommendation.primary}.\nProject stage: ${stage.replace(/^./, (letter) => letter.toUpperCase())}.${contextLine}\nSuggested next step: ${stageDescriptions[stage]}`;
}

function showResult() {
  const goal = selectedValue("goal");
  const stage = selectedValue("stage");
  const recommendation = recommendations[goal];
  const challenge = challengeField.value.trim();

  projectBrief = createBrief(goal, stage, challenge);
  document.querySelector("#result-title").textContent = recommendation.title;
  document.querySelector("#result-description").textContent = stageDescriptions[stage];
  document.querySelector("#primary-service").textContent = recommendation.primary;
  document.querySelector("#primary-reason").textContent = recommendation.reason;
  document.querySelector("#secondary-service").textContent = recommendation.secondary;
  document.querySelector("#brief-preview").textContent = projectBrief.replaceAll("\n", " ");

  const subject = encodeURIComponent(`Project enquiry: ${recommendation.primary}`);
  const body = encodeURIComponent(`Hello Cynbit team,\n\n${projectBrief}\n\nI'd love to discuss this further.`);
  document.querySelector("#email-link").href = `mailto:opportunities@cynbit.in?subject=${subject}&body=${body}`;
  form.hidden = true;
  document.querySelector(".step-topline").hidden = true;
  document.querySelector(".progress-track").hidden = true;
  resultPanel.hidden = false;
  document.querySelector("#result-title").focus({ preventScroll: true });
}

function clearErrors() {
  document.querySelector("#goal-error").hidden = true;
  document.querySelector("#stage-error").hidden = true;
}

nextButton.addEventListener("click", () => {
  clearErrors();
  if (currentStep === 0 && !selectedValue("goal")) {
    document.querySelector("#goal-error").hidden = false;
    form.querySelector('input[name="goal"]')?.focus();
    return;
  }
  if (currentStep === 1 && !selectedValue("stage")) {
    document.querySelector("#stage-error").hidden = false;
    form.querySelector('input[name="stage"]')?.focus();
    return;
  }
  if (currentStep < panels.length - 1) {
    showStep(currentStep + 1);
    return;
  }
  showResult();
});

backButton.addEventListener("click", () => {
  if (currentStep > 0) {
    clearErrors();
    showStep(currentStep - 1);
  }
});

challengeField.addEventListener("input", () => {
  characterCount.textContent = `${challengeField.value.length} / 400`;
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(projectBrief);
    copyStatus.textContent = "Brief copied to clipboard.";
  } catch {
    const temporaryField = document.createElement("textarea");
    temporaryField.value = projectBrief;
    temporaryField.setAttribute("readonly", "");
    temporaryField.style.position = "fixed";
    temporaryField.style.opacity = "0";
    document.body.append(temporaryField);
    temporaryField.select();
    const copied = document.execCommand("copy");
    temporaryField.remove();
    copyStatus.textContent = copied ? "Brief copied to clipboard." : "Clipboard access is unavailable. Select and copy the brief from the email.";
  }
});

document.querySelector("#restart-button").addEventListener("click", () => {
  form.reset();
  challengeField.value = "";
  characterCount.textContent = "0 / 400";
  copyStatus.textContent = "";
  resultPanel.hidden = true;
  document.querySelector(".step-topline").hidden = false;
  document.querySelector(".progress-track").hidden = false;
  form.hidden = false;
  showStep(0);
});

showStep(0);
