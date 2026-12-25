---
title: CI/CD Workflow Specification - CI
version: 1.1
date_created: 2026-12-25
last_updated: 2026-12-25
owner: DevOps Team
tags: [process, cicd, github-actions, automation, nextjs, verification]
---

## Workflow Overview

**Purpose**: Verify that every proposed and accepted change lints, type-checks, passes automated tests, and produces a production build of the personal website.
**Trigger Events**: Pull request opened or updated; push to `main`; manual dispatch
**Target Environments**: GitHub-hosted Linux runner; no deployment target

## Execution Flow Diagram

```mermaid
graph TD
    A[Trigger Event] --> B[Prepare source and toolchain]
    B --> C[Install locked dependencies]
    C --> D[Lint]
    D --> E[Type check]
    E --> F[Unit tests]
    F --> G[Production build]
    G --> H[Success]
    C -->|Fail| I[Failure]
    D -->|Fail| I
    E -->|Fail| I
    F -->|Fail| I
    G -->|Fail| I

    style A fill:#e1f5fe
    style H fill:#e8f5e8
    style I fill:#ffebee
    style B fill:#f3e5f5
    style C fill:#f3e5f5
    style D fill:#f3e5f5
    style E fill:#f3e5f5
    style F fill:#f3e5f5
    style G fill:#f3e5f5
```

## Jobs & Dependencies

| Job Name | Purpose | Dependencies | Execution Context |
|----------|---------|--------------|-------------------|
| verify | Install, lint, type-check, test, and build the site | Trigger event | GitHub-hosted Ubuntu runner; read-only repository access |

## Requirements Matrix

### Functional Requirements
| ID | Requirement | Priority | Acceptance Criteria |
|----|-------------|----------|-------------------|
| REQ-001 | Run on every pull request | High | A pull request event starts the verify job |
| REQ-002 | Run on every push to `main` | High | A push to `main` starts the verify job |
| REQ-003 | Allow manual execution | Medium | A workflow dispatch starts the verify job |
| REQ-004 | Check out the change under review | High | Pull requests verify the proposed head revision |
| REQ-005 | Install from the committed lockfile | High | Dependency install fails if the lockfile is missing or out of date |
| REQ-006 | Enforce lint rules | High | Lint errors fail the job |
| REQ-007 | Enforce static types | High | Type errors fail the job |
| REQ-008 | Run the unit test suite | High | Any failing test fails the job |
| REQ-009 | Produce a production build | High | Build errors fail the job |
| REQ-010 | Execute quality gates in series | High | Each gate runs only after the previous gate passes |

### Security Requirements
| ID | Requirement | Implementation Constraint |
|----|-------------|---------------------------|
| SEC-001 | Least-privilege token | Workflow token may read repository contents only |
| SEC-002 | No secret material | Job must succeed without repository or environment secrets |
| SEC-003 | Untrusted pull request code | Workflow uses the pull request event, not a privileged target-branch context |
| SEC-004 | Immutable action references | Third-party and official actions are pinned to full commit SHAs |
| SEC-005 | No persisted checkout credentials | The checked-out workspace does not retain the workflow token |
| SEC-006 | Reproducible toolchain | Package manager version comes from the repository manifest; language runtime major version is declared |

### Performance Requirements
| ID | Metric | Target | Measurement Method |
|----|-------|--------|-------------------|
| PERF-001 | End-to-end duration | Finish within 15 minutes | Job timeout and Actions duration |
| PERF-002 | Dependency reuse | Restore previously downloaded packages when the lockfile is unchanged | Cache hit on subsequent runs |
| PERF-003 | Stale run control | Cancel superseded runs for the same pull request or branch | Concurrency group with cancel-in-progress |

## Input/Output Contracts

### Inputs

```yaml
# Environment Variables
# None required. SITE_URL is optional at application runtime and is not set by this workflow.

# Repository Triggers
paths: []  # No path filters; every change is verified
branches:
  pull_request: all
  push: [main]
manual: workflow_dispatch
```

### Outputs

```yaml
# Job Outputs
# None. The workflow is a pass/fail quality gate and publishes no artifacts.
verify_result: status  # Description: success only if install, lint, types, tests, and build all pass
```

### Secrets & Variables

| Type | Name | Purpose | Scope |
|------|------|---------|-------|
| — | — | No secrets or custom variables are consumed | — |

## Execution Constraints

### Runtime Constraints

- **Timeout**: 15 minutes
- **Concurrency**: One active run per workflow and pull request or ref; newer runs cancel older ones
- **Resource Limits**: Standard GitHub-hosted Ubuntu runner

### Environmental Constraints

- **Runner Requirements**: Linux runner with Git, network access, and Node.js 24
- **Repository Constraint**: Git object format is SHA-256; checkout must operate on that format
- **Network Access**: Outbound access to the GitHub Actions marketplace, package registry, and Node.js distribution
- **Permissions**: `contents: read`

## Error Handling Strategy

| Error Type | Response | Recovery Action |
|------------|----------|-----------------|
| Checkout or toolchain setup failure | Fail the job immediately | Re-run after fixing runner, Git object-format, or action setup issues |
| Dependency install failure | Fail the job; later gates do not run | Restore lockfile consistency and re-run |
| Lint failure | Fail the job; later gates do not run | Fix lint errors and push a new revision |
| Type check failure | Fail the job; tests and build do not run | Fix type errors and push a new revision |
| Test failure | Fail the job; build does not run | Fix failing tests or implementation and push a new revision |
| Production build failure | Fail the job | Fix build errors and push a new revision |
| Superseded run | Cancel the older in-progress run | Rely on the newest revision's result |
| Deployment failure | Not applicable | Workflow does not deploy |

## Quality Gates

### Gate Definitions

| Gate | Criteria | Bypass Conditions |
|------|----------|-------------------|
| Dependency integrity | Frozen lockfile install succeeds | None |
| Lint | Project lint command succeeds | None |
| Type safety | Project type check succeeds | None |
| Unit tests | All automated tests pass | None |
| Production build | Application production build succeeds | None |
| Security scan | Not currently enforced | Not applicable |
| Test coverage | No numeric coverage threshold | Not applicable |

## Monitoring & Observability

### Key Metrics

- **Success Rate**: Share of verify runs that complete all gates
- **Execution Time**: Total job duration from trigger to completion
- **Resource Usage**: GitHub Actions run history; no custom metrics pipeline

### Alerting

| Condition | Severity | Notification Target |
|-----------|----------|-------------------|
| Verify job fails on a pull request | High | Pull request checks UI |
| Verify job fails on `main` | High | Default branch commit status |
| Dedicated paging channel | — | None configured |

## Integration Points

### External Systems

| System | Integration Type | Data Exchange | SLA Requirements |
|--------|------------------|---------------|------------------|
| GitHub Actions | Hosted execution | Workflow status on commits and pull requests | Best-effort hosted runner availability |
| Package registry | Dependency download | Locked package artifacts | Install must fail closed on registry or lockfile errors |
| Node.js distribution | Runtime provisioning | Language runtime | Runtime must match the declared major version |
| Dependency update bot | Scheduled pull requests | Action and package version updates | Weekly update proposals |

### Dependent Workflows

| Workflow | Relationship | Trigger Mechanism |
|----------|--------------|-------------------|
| None | This is the only repository workflow | — |

## Compliance & Governance

### Audit Requirements

- **Execution Logs**: Retained by GitHub Actions according to repository settings
- **Approval Gates**: None; the workflow is fully automated
- **Change Control**: Update this specification first, then the workflow, then verify on a pull request

### Security Controls

- **Access Control**: Read-only repository permission
- **Secret Management**: No secrets in scope
- **Vulnerability Scanning**: Dependency updates proposed weekly; no inline vulnerability gate

## Edge Cases & Exceptions

### Scenario Matrix

| Scenario | Expected Behavior | Validation Method |
|----------|-------------------|-------------------|
| Pull request from a fork | Verify the proposed revision with a read-only token | Open a fork pull request and inspect the checked-out revision |
| Pull request updates while a run is in progress | Cancel the superseded run | Push twice quickly and inspect Actions history |
| Lockfile drift | Install fails | Change a dependency without updating the lockfile |
| Empty blog content set | Build still succeeds | Run the production build with no published posts |
| SHA-256 Git object format | Checkout succeeds | Confirm the verify job can clone this repository |
| Manual dispatch | Verify the selected revision | Start the workflow from the Actions UI |

## Validation Criteria

### Workflow Validation

- **VLD-001**: Pull request, `main` push, and manual dispatch events start the verify job
- **VLD-002**: The job fails if lint, type checking, tests, or the production build fails
- **VLD-003**: The workflow token cannot write repository contents
- **VLD-004**: A successful run means install, lint, types, tests, and build all passed
- **VLD-005**: Action references resolve to pinned commits

### Performance Benchmarks

- **PERF-001**: A clean run finishes within the 15-minute timeout
- **PERF-002**: Unchanged lockfiles reuse the package cache when available
- **PERF-003**: A newer run for the same concurrency key cancels the previous run

## Change Management

### Update Process

1. **Specification Update**: Modify this document first
2. **Review & Approval**: Pull request review by a repository maintainer
3. **Implementation**: Apply changes to the workflow
4. **Testing**: Open or update a pull request and confirm all gates run
5. **Deployment**: Merge to `main`; the workflow itself is not deployed

### Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-12-25 | Initial specification of the existing CI workflow | DevOps Team |
| 1.1 | 2026-12-25 | Add lint gate, pinned actions, concurrency, timeout, least-privilege checkout, and manual dispatch | DevOps Team |

## Related Specifications

- None. This repository currently has a single CI workflow and no deployment workflow.
