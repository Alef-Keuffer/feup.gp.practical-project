# Deck CI timing

[Issue #123](https://github.com/Alef-Keuffer/feup.gp.practical-project/issues/123) remains open. On 13 December 2026, the latest [Deck check](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49161058386) exited early and preceded the optimizations. **Zero qualifying builds** are available. The median, change in preview latency and net runner savings are pending. The strict target of a median below 45 seconds is a reporting criterion only.

## Before the changes

The [decision record](../grilling/2026-12-13-ci-speed.md) gives a 77 s baseline for the required workflow and 69 s for the parallel preview workflow. Using job completion instead of workflow completion gives 76 s and 68 s respectively for the five pairs below. Keep 77 s as the agreed reference.

Each elapsed time starts at its workflow's creation. Runner time sums the active durations of the changes, required build and preview build jobs, excluding queueing and publication. All columns are in seconds. Links open the source runs.

| PR head | Through build-deck | Through preview build | Check runner | Preview runner | Combined runner |
| --- | ---: | ---: | ---: | ---: | ---: |
| d5cb85f | [79](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49153933490) | [55](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49153933509) | 72 | 52 | 124 |
| 4fabf8e | [76](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49154416586) | [66](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49154416619) | 70 | 63 | 133 |
| 02ea72a | [74](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49156067992) | [68](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49156067951) | 68 | 65 | 133 |
| a4f4f3d | [69](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49156198756) | [73](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49156198769) | 64 | 70 | 134 |
| 99f3814 | [84](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49159455123) | [123](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49159455220) | 77 | 119 | 196 |

These builds used 12.00 runner minutes in total, averaging 2.40 per pair. The separate preview builds accounted for 6.15 minutes. Reusing the artifact eliminates that job. Actual savings depend on the new required build and publication durations. These are unrounded job times, before any billing rules.

## Preview publication before the changes

Three matching publishers completed the Pages step. Elapsed time runs from Deck check creation through successful `actions/deploy-pages` completion, including queueing and the workflow handoff. The deployment step is part of that total. The last column sums all publisher jobs separately from the build costs above.

| PR head | Through Pages (s) | Deployment step (s) | Publisher runner (s) |
| --- | ---: | ---: | ---: |
| d5cb85f | [411](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49154033593) | 328 | 348 |
| a4f4f3d | [420](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49156329496) | 320 | 339 |
| 99f3814 | [155](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49159678260) | 6 | 24 |

The median through Pages was 411 s. Publications for [4fabf8e](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49154534122) and [02ea72a](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49156184500) failed and are excluded from this median.

## Collecting the optimized sample

1. List candidates with `gh run list --workflow deck-check.yml --event pull_request --status success --limit 50`. Take at least five consecutive successful full builds with the new workflow. Keep cold caches and queue delays. Exclude early exits by requiring a successful `build-site.sh` step. Use original attempts so creation and job timestamps refer to the same attempt.
2. Run `gh run view RUN_ID --attempt 1 --json url,createdAt,headSha,jobs` for each. Link the run and record `build-deck.completedAt − createdAt`. Compare the median with 77 s and test whether it is strictly below 45 s. Compare mean active job minutes (sum of check job durations divided by 60 per run, excluding publication) with 2.40 for comparable preview-eligible builds.
3. Once the publisher runs from the updated default branch, match each eligible check to Deck preview publish by its source `RUN_ID` in `gh run view PUBLISH_ID --log`. Verify the head SHA. Record the shared build duration, deployment step, total through Pages and publisher runner time using the definitions above. Report failed, skipped or missing publications separately. Keep eligible full checks in the required-check sample even when publication fails.
4. Only if the required median is at least 45 s, benchmark a prebuilt container on the same revisions and runner class with comparable cache conditions. Include image pull time. Compare elapsed medians and rendering of the site and all three PDFs against the runner checks, then record a recommendation.
