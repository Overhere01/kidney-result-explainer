// CKD-EPI 2021 creatinine equation, from Table 2 of Inker et al., NEJM 2021. Creatinine in mg/dL.
// A plain script, not a module, so index.html also works when opened straight from disk.
(() => {
  // KDIGO categories, mildest first. `min` is the lowest whole-number eGFR in the category.
  const STAGES = [
    { min: 90, name: "stage 1 range", short: "1" },
    { min: 60, name: "stage 2 range", short: "2" },
    { min: 45, name: "stage 3a", short: "3a" },
    { min: 30, name: "stage 3b", short: "3b" },
    { min: 15, name: "stage 4", short: "4" },
    { min: 0, name: "stage 5", short: "5" },
  ];

  // Rounded to a whole number, as labs report it, so the number and its stage always agree.
  function egfr({ sex, age, creatinine }) {
    const female = sex === "female";
    const ratio = creatinine / (female ? 0.7 : 0.9);
    return Math.round(
      142 * Math.min(ratio, 1) ** (female ? -0.241 : -0.302) * Math.max(ratio, 1) ** -1.2 *
        0.9938 ** age * (female ? 1.012 : 1),
    );
  }

  // The measured values for which this estimate would be within 30%, the accuracy the study reports.
  const likelyRange = (value) => [Math.round(value / 1.3), Math.round(value / 0.7)];

  const stageOf = (value) => STAGES.find((s) => value >= s.min);

  const api = { STAGES, egfr, likelyRange, stageOf };
  globalThis.GFR = api;
  if (typeof module !== "undefined") module.exports = api;
})();
