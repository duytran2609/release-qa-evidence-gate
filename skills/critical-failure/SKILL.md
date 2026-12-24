---
name: critical-failure
description: Block releases when a critical test has failed.
---
# RELEASE-QA R02: critical failure
A current-build failed critical test blocks release (HOLD). Attach a defect identifier, reproduction steps, expected versus actual behavior and an explicit retest against the candidate build. The rule does not permit a critical failure to be waived by a non-critical exception.
