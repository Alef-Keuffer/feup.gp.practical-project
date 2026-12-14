# Deck CI timing

**The required check missed the target.** On 14 December 2026 the median was 58 seconds, 19 seconds faster than the agreed 77-second baseline but above the strict goal of under 45 seconds. Keep the runner setup. The prebuilt Playwright image was slower on every paired revision. The goal remains a reporting criterion only.

## Six consecutive full PR checks

These were the six latest successful full checks at 08:04 UTC on 14 December. All were first attempts with a successful site build and artifact upload. I downloaded all six artifacts and found text on every slide. No cache or queue delays were removed. The check column runs from workflow creation through completion of `build-deck`. Runner columns measure active job time. All times are seconds.

| PR head | Check | Check runner | Through Pages | Deployment step | Publisher runner |
| --- | ---: | ---: | ---: | ---: | ---: |
| 001a106 | [60](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49235067151) | 57 | [87](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49235215945) | 6 | 22 |
| 0a8efc4 | [51](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49236205389) | 47 | [77](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49236328466) | 6 | 21 |
| ce1235f | [42](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49237266577) | 39 | [72](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49237374357) | 7 | 27 |
| f37d4e3 | [56](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49238163064) | 52 | [Skipped](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49238298698) | — | 16 |
| 0bdd2c4 | [60](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49239080652) | 57 | [Skipped](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49239230878) | — | 20 |
| b9ac74e | [63](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49240391580) | 59 | [90](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49240551981) | 6 | 21 |

The shared build consumed 311 seconds across six checks, averaging **0.86 runner minutes per update**, down 64% from 2.40 for the previous two builds. The separate preview build now consumes zero. Publisher jobs added 127 seconds across the six updates, including skips. Combined usage averaged 1.22 minutes per update before billing rounding. These figures exclude later closure and production jobs.

I matched each publisher by source run ID and head SHA. Four deployments completed, with a median of **82 seconds through Pages** from check creation, including the shared build, handoff, queue and deployment. The deployment step alone took a median of 6 seconds. Both skipped deployments reached the publisher after their PRs had merged. They count toward check time and runner usage only. The previous 411-second publication median came from just three successes, two with unusually long Pages steps. The samples cannot isolate how much of the change came from the workflow.

## Paired container trial

The [hosted matrix](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533) ran five pairs on fresh GitHub-hosted `ubuntu-latest` x64 runners. Each merge revision had the same Git tree as its corresponding PR head above. Both arms restored the same npm cache key, used the host's Node LTS, installed locked dependencies, ran both test suites and the Chromium probe, built the site and uploaded it. The image arm pulled `mcr.microsoft.com/playwright:v1.65.2-noble` and ran those commands in Docker. All rows include queueing from the same push workflow creation through job completion. This controlled trial is separate from the PR sample.

| Revision | Runner (s) | Container (s) | Pull included (s) |
| --- | ---: | ---: | ---: |
| 13ecc0f | [50](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860586) | [82](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860512) | 19 |
| 820f9dd | [60](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860110) | [70](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860427) | 16 |
| a3614fd | [39](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860715) | [79](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860557) | 16 |
| 1bd17ea | [51](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860662) | [80](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860485) | 18 |
| 25b5418 | [43](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860599) | [73](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860582) | 17 |
| **Median** | **50** | **79** | **17** |

Each image lacked DejaVu Sans and triggered the installation fallback. No runner did. This result applies to the stock image. A custom image with bundled fonts would need its own trial.

Chromium screenshots of the first slide and MVP landing page at 1280 × 720 matched within every pair. PyMuPDF comparisons at 72 dpi showed matching page counts and dimensions for all three PDFs. Handouts matched pixel for pixel. Notes differed only within the timestamp on page one. Four slide PDFs matched exactly. In the fifth pair (`13ecc0f`), **the runner produced 36 blank pages and still passed**. The image matched all 36 pages of the original PR artifact. Excluding that pair from both arms gives medians of 47 and 76 seconds respectively, with the same recommendation.

## Failure investigation

The [production build](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49240706611) on `25b5418` exported notes, then timed out waiting 30 seconds for a visible print-page body in Slidev. It failed before deployment. Both the parallel rerun in the matrix and a [serial control](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49242704533/job/151492860659) produced 39 nonempty slides. The port fallback warning also appeared on successful jobs. The original logs contain no browser trace proving a root cause. The Pages snapshot at `74c4c74` still contains the 39 nonempty slides from the previous production deployment.

A [second hosted trial](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49243184473) ran five export pairs per mode on `25b5418`. The usual parallel commands produced slide text in five of five trials. With independent fresh Vite caches, one of five parallel runs returned success with no extractable text on any of its 39 slides. All five serial runs had text on every slide. None reproduced the timeout. The default and serial arms reused optimizer data after the first trial, so these results cannot quantify the effect of concurrency alone.

For #118, keep the MVP and deck builds concurrent but serialize PDF exports pending a reliable rendering check. Reject empty slide content before upload and verify the check against a known blank PDF. The current count comparison cannot detect a correctly sized blank deck. Rebuild the missed production revision or its successor after validation.

The [#145 cleanup](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49230704161) and [#149 cleanup](https://github.com/Alef-Keuffer/feup.gp.practical-project/actions/runs/49236636584) each uploaded `github-pages` successfully. The deployment action found zero artifacts 0.41 and 0.79 seconds later respectively. The Actions API subsequently listed the same unexpired IDs, `16725630055` and `16726253966`. This is consistent with delayed artifact visibility. Both failures occurred during removal of closed PR previews. Neither reached the recording step. Both preview directories remained in `deck-previews` at `74c4c74`.

For #122, before deployment, wait briefly with bounded retries for the exact uploaded artifact ID to appear. Fail closed if it stays missing. Reprocess the two removals against the latest snapshot and verify the paths and comments after successful deployment.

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

## Reproducing the measurements for [#123](https://github.com/Alef-Keuffer/feup.gp.practical-project/issues/123)

1. List candidates with `gh run list --workflow deck-check.yml --event pull_request --status success --limit 50`. Take at least five consecutive successful full builds with the new workflow. Keep cold caches and queue delays. Exclude early exits by requiring a successful `build-site.sh` step. Use original attempts so creation and job timestamps refer to the same attempt.
2. Run `gh run view RUN_ID --attempt 1 --json url,createdAt,headSha,jobs` for each. Link the run and record `build-deck.completedAt − createdAt`. Compare the median with 77 s and test whether it is strictly below 45 s. Compare mean active job minutes (sum of check job durations divided by 60 per run, excluding publication) with 2.40 for comparable preview-eligible builds.
3. Once the publisher runs from the updated default branch, match each eligible check to Deck preview publish by its source `RUN_ID` in `gh run view PUBLISH_ID --log`. Verify the head SHA. Record the shared build duration, deployment step, total through Pages and publisher runner time using the definitions above. Report failed, skipped or missing publications separately. Keep eligible full checks in the required-check sample even when publication fails.
4. Only if the required median is at least 45 s, benchmark a prebuilt container on the same revisions and runner class with comparable cache conditions. Include image pull time. Compare elapsed medians and rendering of the site and all three PDFs against the runner checks, then record a recommendation.
