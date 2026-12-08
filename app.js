/* ==========================================================================
   Linden GI — Interactive Formulary, Dossier Drawer & Clinical Intake Logic
   ========================================================================== */

const FORMULARY = {
  diltiazem: {
    id: "diltiazem",
    code: "LGI-01 · TOPICAL VASODILATOR",
    name: "Diltiazem 2% Targeted Fissure Ointment",
    actives: "Diltiazem HCl 2%",
    base: "Anhydrous Liposomal Barrier Base",
    supply: "30 g Metered Airless Pump · 90-day supply",
    price: "$68",
    hsa: "HSA / FSA Eligible",
    pregnancyNote: "Specialist review required; nifedipine-based protocols are often preferred in pregnancy.",
    mechanism:
      "Topical calcium-channel blockade reduces resting internal anal sphincter pressure and improves local anodermal blood flow, addressing the root ischemic driver of chronic fissures with a low rate of systemic headache.",
    dosing: "Apply 0.5 g (one metered pump actuation) externally or perianally twice daily as directed by your specialist.",
    concernMatch: "fissure"
  },
  nifedipine: {
    id: "nifedipine",
    code: "LGI-02 · DUAL-ACTION ANALGESIC + VASODILATOR",
    name: "Nifedipine 0.3% + Lidocaine 1.5% Dual-Relief Ointment",
    actives: "Nifedipine 0.3% · Lidocaine HCl 1.5%",
    base: "Non-Irritating Gentle Ointment Base",
    supply: "50 mL Frosted Amber Airless Bottle · 90-day supply",
    price: "$72",
    hsa: "HSA / FSA Eligible · Pregnancy-Considered",
    pregnancyNote: "Frequently considered for prenatal and postpartum fissure relief upon physician evaluation.",
    mechanism:
      "Pairs localized smooth-muscle relaxation (nifedipine) with rapid topical nerve-ending analgesia (lidocaine) to calm acute pain spikes while supporting mucosal tissue recovery.",
    dosing: "Apply a pea-sized metered amount up to 2–3 times daily, especially prior to or following bowel movements.",
    concernMatch: "fissure"
  },
  hydrocortisone: {
    id: "hydrocortisone",
    code: "LGI-03 · ANTI-INFLAMMATORY + PRURITUS RELIEF",
    name: "Hydrocortisone 2.5% + Pramoxine 1% Precision Cream",
    actives: "Hydrocortisone 2.5% · Pramoxine HCl 1%",
    base: "Fragrance-Free Emollient Cream",
    supply: "30 g Metered Dispenser · 90-day supply",
    price: "$64",
    hsa: "HSA / FSA Eligible",
    pregnancyNote: "Short-course topical evaluation performed by reviewing clinician.",
    mechanism:
      "Prescription-strength corticosteroid reduces localized vascular engorgement and perianal inflammation while pramoxine provides non-caine topical itch and discomfort relief.",
    dosing: "Apply thinly to affected perianal area twice daily for physician-directed flare intervals (typically 7–14 days).",
    concernMatch: "hemorrhoids"
  },
  sucralfate: {
    id: "sucralfate",
    code: "LGI-04 · POST-PROCEDURE MUCOSAL BARRIER",
    name: "Sucralfate 10% + Metronidazole 10% Barrier Ointment",
    actives: "Sucralfate 10% · Metronidazole 10%",
    base: "Protective Occlusive Ointment",
    supply: "30 g Metered Dispenser · 60-day supply",
    price: "$78",
    hsa: "HSA / FSA Eligible",
    pregnancyNote: "Physician review required prior to use during pregnancy or lactation.",
    mechanism:
      "Forms an adherent physical barrier over denuded perianal epithelium while localized metronidazole reduces postoperative discomfort and inflammatory bacterial load.",
    dosing: "Apply gently 2–3 times daily following sitz bath or bowel movement as directed by your colorectal clinician.",
    concernMatch: "recovery"
  },
  budesonide: {
    id: "budesonide",
    code: "LGI-05 · LOCALIZED DISTAL ANTI-INFLAMMATORY",
    name: "Budesonide 2 mg Rectal Suppository Protocol",
    actives: "Budesonide 2 mg",
    base: "Precision-Molded Fatty-Acid Suppository",
    supply: "30 Suppositories · 30-day supply",
    price: "$95",
    hsa: "HSA / FSA Eligible",
    pregnancyNote: "Requires specialist review of prior endoscopic diagnosis and current therapy.",
    mechanism:
      "High topical glucocorticoid receptor affinity with extensive first-pass hepatic metabolism delivers potent mucosal flare control with substantially lower systemic steroid exposure.",
    dosing: "Insert 1 suppository (2 mg) rectally at bedtime for the prescribed induction course.",
    concernMatch: "proctitis"
  },
  hyoscyamine: {
    id: "hyoscyamine",
    code: "LGI-06 · RAPID-ONSET GI ANTISPASMODIC",
    name: "Hyoscyamine 0.125 mg Sublingual Antispasmodic",
    actives: "Hyoscyamine Sulfate 0.125 mg",
    base: "Fast-Dissolving Sublingual Tablet",
    supply: "60 Sublingual Tablets · 30-day supply",
    price: "$58",
    hsa: "HSA / FSA Eligible",
    pregnancyNote: "Specialist screening required for anticholinergic contraindications (glaucoma, urinary retention).",
    mechanism:
      "Relaxes hypermotile gastrointestinal smooth muscle via localized muscarinic blockade, relieving sudden post-prandial cramping and IBS pain episodes within 15–20 minutes.",
    dosing: "Dissolve 1 tablet (0.125 mg) under the tongue as needed for acute cramping, up to physician-specified daily max.",
    concernMatch: "ibs"
  }
};

/* ---------- Formulary Category Filtering ---------- */
const filterButtons = document.querySelectorAll(".filter-pill");
const filterableItems = document.querySelectorAll("[data-category]");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    filterableItems.forEach((item) => {
      const cats = (item.dataset.category || "").split(" ");
      const show = filter === "all" || cats.includes(filter);
      item.hidden = !show;
    });
  });
});

/* ---------- Clinical Dossier Slide-Over Drawer ---------- */
const drawer = document.getElementById("dossier-drawer");
const backdrop = document.getElementById("drawer-backdrop");
const drawerCloseBtn = document.getElementById("drawer-close");
const drawerTitle = document.getElementById("drawer-title");
const drawerCode = document.getElementById("drawer-code");
const drawerBody = document.getElementById("drawer-body");

function openDossier(rxKey) {
  const rx = FORMULARY[rxKey];
  if (!rx) return;

  drawerCode.textContent = rx.code;
  drawerTitle.textContent = rx.name;
  drawerBody.innerHTML = `
    <dl class="drawer-spec-table">
      <div class="drawer-spec-row">
        <dt>Active Ingredients</dt>
        <dd class="mono" style="font-size:0.82rem;">${rx.actives}</dd>
      </div>
      <div class="drawer-spec-row">
        <dt>Compounding Base</dt>
        <dd>${rx.base}</dd>
      </div>
      <div class="drawer-spec-row">
        <dt>Dispensing &amp; Supply</dt>
        <dd class="tabular">${rx.supply}</dd>
      </div>
      <div class="drawer-spec-row">
        <dt>All-Inclusive Cash Price</dt>
        <dd class="tabular">${rx.price} (${rx.hsa})</dd>
      </div>
    </dl>

    <div>
      <h4 style="font-family:var(--font-serif);font-size:1.15rem;color:var(--bg-forest);margin-bottom:8px;">Clinical Mechanism</h4>
      <p style="font-size:0.93rem;color:var(--ink-secondary);">${rx.mechanism}</p>
    </div>

    <div>
      <h4 style="font-family:var(--font-serif);font-size:1.15rem;color:var(--bg-forest);margin-bottom:8px;">Typical Dosing Protocol</h4>
      <p style="font-size:0.93rem;color:var(--ink-secondary);">${rx.dosing}</p>
    </div>

    <div style="padding:14px 16px;background:var(--bg-alabaster);border-radius:var(--radius-sm);font-size:0.86rem;color:var(--ink-secondary);">
      <strong style="color:var(--bg-forest);">Prenatal / Safety Note:</strong> ${rx.pregnancyNote}
    </div>

    <div style="margin-top:auto;padding-top:16px;border-top:1px solid var(--border-hairline);display:flex;gap:12px;">
      <button type="button" class="btn btn-primary" style="flex:1;" id="drawer-select-btn">Select for Clinical Intake</button>
    </div>
  `;

  document.getElementById("drawer-select-btn").addEventListener("click", () => {
    closeDossier();
    preselectRxForIntake(rxKey);
  });

  drawer.classList.add("is-open");
  backdrop.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.setAttribute("aria-hidden", "false");
  drawerCloseBtn.focus();
}

function closeDossier() {
  drawer.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-dossier]").forEach((btn) => {
  btn.addEventListener("click", () => openDossier(btn.dataset.openDossier));
});

drawerCloseBtn.addEventListener("click", closeDossier);
backdrop.addEventListener("click", closeDossier);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer.classList.contains("is-open")) {
    closeDossier();
  }
});

/* ---------- Interactive 4-Step Clinical Intake Wizard ---------- */
const intakeState = {
  step: 1,
  concern: "fissure",
  duration: "subacute",
  severity: "moderate",
  pregnancy: "no",
  redFlags: [],
  preferredRx: null
};

const panels = document.querySelectorAll(".intake-panel");
const stepIndicators = document.querySelectorAll("[data-step-ind]");
const progressFill = document.getElementById("intake-progress-fill");

function goToStep(stepNum) {
  intakeState.step = stepNum;
  panels.forEach((p) => p.classList.toggle("is-active", Number(p.dataset.step) === stepNum));
  stepIndicators.forEach((ind) => {
    const n = Number(ind.dataset.stepInd);
    ind.classList.toggle("is-active", n === stepNum);
    ind.classList.toggle("is-done", n < stepNum);
  });
  progressFill.style.width = `${(stepNum / 4) * 100}%`;

  if (stepNum === 4) {
    renderRecommendation();
  }
}

function preselectRxForIntake(rxKey) {
  const rx = FORMULARY[rxKey];
  if (!rx) return;
  intakeState.preferredRx = rxKey;
  intakeState.concern = rx.concernMatch;

  document.querySelectorAll("#concern-choices .choice-option").forEach((opt) => {
    opt.classList.toggle("is-selected", opt.dataset.concern === rx.concernMatch);
  });

  goToStep(2);
  document.getElementById("intake").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-select-rx]").forEach((btn) => {
  btn.addEventListener("click", () => preselectRxForIntake(btn.dataset.selectRx));
});

document.querySelectorAll("#concern-choices .choice-option").forEach((opt) => {
  opt.addEventListener("click", () => {
    intakeState.concern = opt.dataset.concern;
    intakeState.preferredRx = null;
    document.querySelectorAll("#concern-choices .choice-option").forEach((o) => {
      o.classList.toggle("is-selected", o === opt);
    });
  });
});

document.querySelectorAll("[data-seg-group]").forEach((group) => {
  const key = group.dataset.segGroup;
  group.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      intakeState[key] = btn.dataset.val;
      group.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.toggle("is-selected", b === btn);
      });
    });
  });
});

document.querySelectorAll("[data-next-step]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (intakeState.step === 3) {
      intakeState.redFlags = Array.from(
        document.querySelectorAll("#safety-checks input:checked")
      ).map((cb) => cb.value);
    }
    goToStep(Number(btn.dataset.nextStep));
  });
});

document.querySelectorAll("[data-prev-step]").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(Number(btn.dataset.prevStep)));
});

function matchRx() {
  if (intakeState.preferredRx && FORMULARY[intakeState.preferredRx]) {
    if (intakeState.pregnancy === "yes" && intakeState.preferredRx === "diltiazem") {
      return FORMULARY.nifedipine;
    }
    return FORMULARY[intakeState.preferredRx];
  }

  if (intakeState.concern === "fissure") {
    if (intakeState.pregnancy === "yes" || intakeState.severity === "severe") {
      return FORMULARY.nifedipine;
    }
    return FORMULARY.diltiazem;
  }
  if (intakeState.concern === "hemorrhoids") {
    return intakeState.severity === "severe" ? FORMULARY.nifedipine : FORMULARY.hydrocortisone;
  }
  if (intakeState.concern === "pruritus") return FORMULARY.hydrocortisone;
  if (intakeState.concern === "recovery") return FORMULARY.sucralfate;
  if (intakeState.concern === "proctitis") return FORMULARY.budesonide;
  if (intakeState.concern === "ibs") return FORMULARY.hyoscyamine;
  return FORMULARY.diltiazem;
}

function renderRecommendation() {
  const rx = matchRx();
  const alertSlot = document.getElementById("safety-alert-slot");
  const recBox = document.getElementById("recommendation-box");
  const submitArea = document.getElementById("intake-submit-area");

  const hasUrgentRedFlag = intakeState.redFlags.some((f) =>
    ["heavy-bleeding", "fever", "weight-loss"].includes(f)
  );
  const hasHypotension = intakeState.redFlags.includes("hypotension");

  if (hasUrgentRedFlag) {
    alertSlot.innerHTML = `
      <div class="alert-banner">
        <strong>Clinical Safety Triage Flagged:</strong> One or more reported symptoms (heavy bleeding, fever/abscess signs, or unexplained weight loss) warrant prompt in-person gastroenterology or urgent evaluation before asynchronous prescription fulfillment. Your reviewing specialist will message you directly regarding next steps.
      </div>
    `;
  } else if (hasHypotension) {
    alertSlot.innerHTML = `
      <div class="alert-banner" style="background:var(--bg-alabaster);border-color:var(--accent-amber);color:var(--bg-forest);">
        <strong>Vasodilator Sensitivity Noted:</strong> Your specialist will review your blood-pressure history before authorizing topical calcium-channel blockers or may adjust to a non-vasodilator alternative.
      </div>
    `;
  } else {
    alertSlot.innerHTML = "";
  }

  const pregnancyTag =
    intakeState.pregnancy === "yes"
      ? "Prioritized for pregnancy-considered clinical review. "
      : "";

  recBox.innerHTML = `
    <div class="rec-header">
      <span class="rec-name">${rx.name}</span>
      <span class="rec-price tabular">${rx.price}</span>
    </div>
    <div class="rec-meta tabular">
      <span>${rx.actives}</span>
      <span>${rx.supply}</span>
      <span>${rx.hsa}</span>
    </div>
    <p class="rec-rationale">
      ${pregnancyTag}${rx.mechanism}
    </p>
  `;

  submitArea.innerHTML = `
    <div class="intake-footer">
      <button type="button" class="btn btn-secondary btn-sm" id="edit-answers-btn">Edit Answers</button>
      <button type="button" class="btn btn-primary btn-sm" id="submit-intake-btn">Submit Dossier for Review</button>
    </div>
  `;

  document.getElementById("edit-answers-btn").addEventListener("click", () => goToStep(3));
  document.getElementById("submit-intake-btn").addEventListener("click", () => {
    submitArea.innerHTML = `
      <div class="intake-confirmation">
        <strong style="color:var(--bg-forest);font-family:var(--font-serif);font-size:1.15rem;">Dossier Queued for Specialist Review</strong>
        <p style="font-size:0.9rem;color:var(--ink-secondary);">
          Interactive prototype confirmation: In production, this chart routes directly to the on-call GI clinician queue with 24-hour SLA and triggers metered pharmacy fulfillment upon approval.
        </p>
        <div style="margin-top:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="reset-intake-btn">Reset Interactive Intake</button>
        </div>
      </div>
    `;
    document.getElementById("reset-intake-btn").addEventListener("click", () => {
      document.querySelectorAll("#safety-checks input").forEach((cb) => (cb.checked = false));
      intakeState.redFlags = [];
      intakeState.preferredRx = null;
      goToStep(1);
    });
  });
}

/* ---------- Physician Partner Economics Toggle ---------- */
const partnerToggleBtn = document.getElementById("toggle-partner-panel");
const partnerPanel = document.getElementById("partner-economics-panel");

partnerToggleBtn.addEventListener("click", () => {
  const isHidden = partnerPanel.hidden;
  partnerPanel.hidden = !isHidden;
  partnerToggleBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
  partnerToggleBtn.textContent = isHidden
    ? "Hide Clinical Partner Model"
    : "View Clinical Partner Model";
});
