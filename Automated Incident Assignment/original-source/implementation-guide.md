# Implementation guide: Automated Incident Assignment

Do the [common setup](../../docs/common-setup.md) first.

## Steps
1. Create table `u_assignment_rule` (System Definition > Tables) with the fields in data-model.md
2. Create groups with 2+ active members
3. Add rules, then create the Script Include and Business Rule
4. Disable overlapping native assignment rules while testing

## Components: where to create them
| File | Where and when it runs |
|---|---|
| [AssignmentEngine.js](src/script-includes/AssignmentEngine.js) | Script Include ; Name: AssignmentEngine ; Client callable: false |
| [auto_assign.js](src/business-rules/auto_assign.js) | Business Rule ; Table: incident ; When: before ; Insert ; Order: 200 ; Condition: Assignment group is empty |

## Flow Designer
Flow alternative: trigger Record Created on Incident; action Look Up Record on u_assignment_rule; action Update Record. Use either the flow or the Business Rule, never both.

## Security
u_assignment_rule: read for `itil`; create, write, delete for `admin` only.

## Error handling
Read messages shown on the form, then System Logs > System Log > All. Use Script Debugger for server scripts and the browser console for client scripts.
