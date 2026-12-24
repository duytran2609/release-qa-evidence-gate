---
name: limited-waiver
description: Handle a non-critical failed test using a bounded written exception.
---
# RELEASE-QA R04: limited waiver
A non-critical FAILED check can be marked CONDITIONAL only with an explicit approval ID, an owner, a future expiration date and documented residual risk, all associated with the candidate build. If any field is missing, expired, or refers to a different build, HOLD. Never imply the failed check actually passed.
