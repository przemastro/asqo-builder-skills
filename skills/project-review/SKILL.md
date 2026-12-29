---
name: project-review
version: 0.1.0
description: Compare observed behavior with acceptance criteria.
---

# Project review

## Input

For each check, provide a location, a test description, an expected outcome and an optional observation. Use generic paths and examples.

## Output

List matches, mismatches and missing observations with their location and test. The pilot compares the supplied strings and cannot inspect the source project.

## Local pilot 0.1.0

The pilot accepts a JSON object and returns text for review. Use synthetic data only. It makes no network requests, writes no files and has no device access.

```json
{
  "checks": [
    {
      "location": "ui/form.js:8",
      "test": "Submit an empty form",
      "expected": "Error",
      "observed": "Saved"
    }
  ]
}
```

Run `node --test skill.test.mjs` in this skill directory. To try the example from the repository root, run `node pilot.mjs project-review`. To test a different synthetic fixture, use `node pilot.mjs project-review example-input.json`. Run only reviewed code.
