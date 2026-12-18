---
title: WaferIQ, Semiconductor Lot-Yield Analytics on AWS
shortTitle: WaferIQ
summary: A serverless web app that computes final-test yield per lot, flags lots that fall below the historical median, and tracks each quality investigation from hypothesis to verified closure.
categories: [software]
featured: true
featuredOrder: 4
period: Oct 2026
date: 2026-10
context: Cloud computing course project, VIT Chennai
team: Team project, 3 students
contribution: Joint team effort. All three of us worked together across the backend, front end and AWS deployment.
technologies: [Python, AWS Lambda, API Gateway, DynamoDB, S3, Cognito, React + Vite]
repo: https://github.com/prishajude/waferiq-semiconductor-yield-analytics
sourceRepo: https://github.com/sanINFj/semiconductor-traceability
keyResults:
  - { value: '23 / 23', label: 'Backend unit tests passing on re-run (Dec 2026)', evidence: reproduced }
  - { value: 'Median', label: 'Historical baseline, robust to a single bad lot', evidence: report }
pipeline:
  - { label: 'React front end', detail: 'Amplify / CloudFront' }
  - { label: 'Cognito', detail: 'sign-in' }
  - { label: 'API Gateway', detail: 'POST /analyze' }
  - { label: 'Lambda', detail: 'quality engine' }
  - { label: 'DynamoDB + S3', detail: 'records, reports' }
pipelineCaption: Request path. Amazon Bedrock summaries and SNS alerts were optional add-ons.
---

## The problem

Test data from semiconductor manufacturing is only useful if someone notices when a lot's yield drops, and if the investigation that follows is tracked to a verified fix. WaferIQ connects the two: it analyses lot yield and records the corrective-action trail.

## Quality engine

| Module | What it does |
|---|---|
| `lot.py` | Lot model with validation, failed-die count and final-test yield |
| `quality_metrics.py` | Yield = passing dies / tested dies, with input checks |
| `anomaly_detector.py` | Flags a lot when its yield is below the **median** of historical lots by at least a set number of percentage points |
| `investigation.py` | State machine: open → hypothesis and evidence → corrective action → verification (did the issue recur?) → close |

The React front end includes a lot explorer, a side-by-side lot comparator, a wafer map, a defect Pareto chart and an investigation report view.

## Why it's here

It links test-floor concepts to working software: die pass/fail, lot yield, excursion detection and corrective-action tracking. Those are the same outputs that DFT test patterns ultimately feed.

## Verification

All 23 backend unit tests pass; they were re-run in December 2026. Console evidence from the deployment shows:
- the API routes,
- the API Gateway → Lambda integration,
- Lambda analysis logs,
- stored S3 objects,
- the Cognito sign-up flow.

## Limitations

- The sample data is synthetic, not production fab data.
- Detection is a single statistical rule, not a learned model.
- There are no automated front-end tests.
- Bedrock invocation was not confirmed.
- The cloud deployment may not stay live.
