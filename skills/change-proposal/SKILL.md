---
name: change-proposal
version: 0.1.0
description: Draft a focused change plan with a regression test and rollback steps.
---

# Change proposal

## Input

Describe a problem, the files in scope, the expected behavior and a control case. Use generic paths and examples.

## Output

Propose a reproducing test, a change limited to the approved scope, a control check and a rollback plan. The reviewer decides whether to proceed.

## Local pilot 0.1.0

The pilot accepts a JSON object and returns text for review. Use synthetic data only. It makes no network requests, writes no files and has no device access.

```json
{
  "problem": "The form accepts an empty field",
  "scope": [
    "ui/form.js"
  ],
  "expected": "Reject empty values",
  "control": "Save a valid value"
}
```

Run `node --test skill.test.mjs` in this skill directory. To try the example from the repository root, run `node pilot.mjs change-proposal`. To test a different synthetic fixture, use `node pilot.mjs change-proposal example-input.json`. Run only reviewed code.
