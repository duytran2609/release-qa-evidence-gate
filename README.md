# Release QA Evidence Gate
Prepared for Knolo Open-Source Challenge #294, Lane 3. Released under Apache-2.0. AI disclosure: this original synthetic example, policy notes and tests were built and tested by an AI agent. The human entrant authorized public licensing; the separate contest submission remains subject to human approval.

## Why this example
A passing test on yesterday's build, an unexecuted critical check, and a risk waiver are frequently confused with release approval. This sample separates evidence collection, a deterministic recommendation, and the actual human sign-off. It packages five reusable QA rules in a pinned local Knolo Knowledge Image and records a receipt for retrieving each rule. The decision engine is intentionally small and independently testable, using an entirely synthetic release.

The policy is a demonstration policy, not a claim that any universal industry standard mandates this decision logic. All eight fixture rows represent required tests. A valid waiver applies only to a non-critical failure and expires at the start of the expiry date (as-of and expiration use UTC dates). A critical failure cannot be waived; unexecuted required tests stop release. The overall evaluator is HOLD if any required row is HOLD or no rows exist, CONDITIONAL if at least one row is CONDITIONAL, otherwise QA_READY. Human sign-off remains separate.

## Contents
- skills/: 5 original policy notes R01–R05.
- evaluate.mjs and fixture.json: deterministic gate and eight independently asserted fictional examples.
- evaluation.json: observed run.
- proof/skills.v5, policy.json, pins.json: exported skills-only image and pin.
- proof/receipts/: five query receipt bundles and observed verify/cite outputs.
- receipts.mjs: calls the actual MCP stdio server, checks each top result against its rule ID using knolo_get, exports redacted receipt, verifies and cites it against the pinned image.

## Verify independently
Requires Node.js 20+ and npm, no online AI model access. Install pinned published packages in a local directory (network operation for installation only):
```sh
npm install --ignore-scripts --no-audit --no-fund @knolo/cli@6.2.13 @knolo/box@0.1.4 @knolo/mcp@0.2.6
node evaluate.mjs
./node_modules/.bin/knolo verify proof/skills.v5
for id in R01 R02 R03 R04 R05; do
  ./node_modules/.bin/knolo receipt verify proof/receipts/$id.receipt.json --pack proof/skills.v5
  ./node_modules/.bin/knolo receipt cite proof/receipts/$id.receipt.json --pack proof/skills.v5
done
```

To repeat the MCP retrieval (use fresh receiver and output directories):
```sh
mkdir -p receiver/audit
./node_modules/.bin/knolo mount add sha256:44f19020e2643a99522fe90d7b2fa51487f4303574dcdacba0f2adca774d2bcb \
  --path "$PWD/proof/skills.v5" --policy "$PWD/proof/policy.json" \
  --config "$PWD/receiver/knolo-mcp.json" --id skills --agent receiver --audit-dir "$PWD/receiver/audit"
node receipts.mjs "$PWD/node_modules/.bin/knolo" "$PWD/node_modules/.bin/knolo-mcp" "$PWD/receiver/knolo-mcp.json" "$PWD/replay"
```

Expected results: eight fixture assertions pass, overall HOLD; individual rule receipts verify true, with record-and-replay integrity, decision allow, redactedCaller true. The query bundle proves retrieval and authorization integrity against this image, NOT that the underlying policy is correct, not that the synthetic tests were executed on a production app, not that a project can deploy.

Pack SHA-256: 44f19020e2643a99522fe90d7b2fa51487f4303574dcdacba0f2adca774d2bcb
State root: sha256-dce236111db9b62234ee0936acef8dd9db1ae25323535ad3663289486bda7a7c

## Rebuild the pack
Use a fresh disposable HOME, point --skills only at the five published policy notes and --managed-skills at an empty directory. Follow the official [pack-share-mount guide](https://github.com/HiveForensics-AI/knolo-core/blob/main/docs/guides/pack-share-mount.md), leaving memory, transcripts and files unset. No private input is needed. A newly built image may have a different pin, so use the bundled image to replay bundled proofs. See [receipt bundle guide](https://github.com/HiveForensics-AI/knolo-core/blob/main/docs/guides/receipt-bundle.md).

No contest submission or payout action has been taken.
