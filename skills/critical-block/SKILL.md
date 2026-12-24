---
name: critical-block
description: Distinguish blocked required tests from observed failures.
---
# RELEASE-QA R03: required block
A required test with status BLOCKED, NOT_RUN or UNKNOWN blocks release (HOLD), even when every executed test passes. Record the prerequisite that prevents execution and arrange a rerun. A blocked test is not evidence that a defect exists.
