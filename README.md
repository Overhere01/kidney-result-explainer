# kidney-result-explainer

An interactive page that shows why the same blood test can mean different things for different people. Set a sex, age and creatinine value, and see the estimated kidney score, its stage and how far off it could be.

**Try it in your browser:** https://overhere01.github.io/kidney-result-explainer/

> **For learning only, not for diagnosis.** If you're worried about a kidney result, ask your doctor.

## An example

Three people with the same creatinine, 1.2 mg/dL:

| Person | Score | Stage | Likely range |
| --- | --- | --- | --- |
| Man, 30 | 83 | 2 range | 64 to 119 |
| Man, 75 | 63 | 2 range | 48 to 90 |
| Woman, 75 | 47 | 3a | 36 to 67 |

The likely range matters: in the study behind the formula, at least 85% of estimates were within 30% of measured kidney function ([Inker and others, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8822996/)). That is often wide enough to cover more than one stage, so one result near a line isn't a verdict.

## Run it

Open `index.html` in a browser. There is nothing to install, and the numbers you choose are not sent or saved.

To run the tests (needs [Node](https://nodejs.org)):

```bash
node --test
```

## Limits

- It covers one formula for adults, CKD-EPI 2021 with creatinine.
- The likely range applies the study's overall accuracy to every result. Real accuracy varies from person to person.
- A stage from one result is not a diagnosis. Kidney disease means a problem lasting more than 3 months.

Sources are listed on the page.
