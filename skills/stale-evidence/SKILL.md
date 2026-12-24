---
name: stale-evidence
description: Reject evidence collected against a different software build.
---
# RELEASE-QA R01: stale evidence
A test result is usable only if observed_build exactly equals candidate_build. A missing observation is unknown, never a pass. If builds differ, mark the test STALE and rerun it against the candidate. Any stale required test blocks release. Record candidate build, observed build, test ID, and the rerun owner.
