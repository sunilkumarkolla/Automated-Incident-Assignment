# Project 02: Automated Incident Assignment

Manual triage delays tickets. New incidents should reach the right group and the least-loaded member.

> **Status:** example code, syntax-checked only. It has **not** been run or tested in a ServiceNow instance. Record your own results.

**MVP:** Rule table maps category to group; script picks the active member with the fewest open incidents.

**Capability class:** A (Assignment Rules, Advanced Work Assignment exist natively) + B (this custom engine, for learning).
(A native, B custom, C licensed, D external. See [the legend](../../docs/common-setup.md).)

## Documents
| File | Content |
|---|---|
| [requirements.md](requirements.md) | Requirements and limitations |
| [architecture.md](architecture.md) | Diagrams |
| [data-model.md](data-model.md) | Tables, fields, relationships |
| [implementation-guide.md](implementation-guide.md) | Build steps and security |
| [test-cases.md](test-cases.md) | Positive and negative tests |
| [interview-questions.md](interview-questions.md) | Practice questions |
| [resume-bullets.md](resume-bullets.md) | Example bullets |
| [screenshots/](screenshots/README.md) | Evidence checklist |

## Demonstration (5 minutes)
1. State the business problem.
2. Show the data model.
3. Run one positive test: Insert hardware incident.
4. Run one negative test: Insert with category that has no rule.
5. Explain one script and one limitation.
