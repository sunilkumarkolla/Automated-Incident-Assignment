<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-02/images/banner.png" alt="Automated Incident Assignment" width="900"></p>

# Automated Incident Assignment

![ServiceNow](https://img.shields.io/badge/Platform-ServiceNow-0b1f3a) ![ITSM](https://img.shields.io/badge/Category-ITSM-e87722) ![Intermediate](https://img.shields.io/badge/Level-Intermediate-1c3d66)

> **Status:** Starter project. The scripts are syntax-checked examples and have not yet been verified in a ServiceNow instance. Update this line after testing.

## Contents

- [Overview](#overview)
- [Business problem](#business-problem)
- [Features](#features)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Data model](#data-model)
- [Setup and installation](#setup-and-installation)
- [Implementation](#implementation)
- [Security](#security)
- [Sample data](#sample-data)
- [Testing and results](#testing-and-results)
- [Screenshots](#screenshots)
- [Issues and troubleshooting](#issues-and-troubleshooting)
- [Project tasks](#project-tasks)
- [Deployment](#deployment)
- [Demonstration](#demonstration)
- [Limitations and future work](#limitations-and-future-work)
- [Disclaimer](#disclaimer)

## Overview

An automated assignment engine that reduces manual triage by routing new incidents to the right team. Admins maintain rules that map each category to an assignment group, and the engine picks the active group member with the fewest open incidents. Existing group assignments are kept, and incidents with no matching rule stay unassigned and are logged.

| Item | Details |
|---|---|
| Project | 02: Automated Incident Assignment |
| Category | ITSM |
| Level | Intermediate |
| Platform | ServiceNow Personal Developer Instance (PDI) |
| Author | YOUR NAME |
| ServiceNow release | YOUR RELEASE |
| Repository | `servicenow-project-02-automated-incident-assignment` |

## Business problem

Manual triage delays tickets. New incidents should reach the right group and the least-loaded member.

### Objective

Rule table maps category to group; script picks the active member with the fewest open incidents.

## Features

1. Admin maintains category-to-group rules
2. Do not overwrite an assignment group already chosen
3. Assign the group member with the fewest active incidents
4. Leave the ticket unassigned and log it if no rule matches

## Technologies

**ServiceNow areas:** Incident Management, Groups and membership

**Skills and tools:** Assignment rules table, Script Includes, GlideAggregate, Business Rules, ServiceNow Personal Developer Instance, JavaScript, Mermaid, Git and GitHub

**Capability notes:** A (Assignment Rules, Advanced Work Assignment exist natively) + B (this custom engine, for learning).

_A = native platform, B = custom development, C = licensed product, D = external system._

## Architecture

### System architecture

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-02/images/system.png" alt="System architecture" width="849"></p>

### Workflow

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-02/images/workflow.png" alt="Workflow" width="299"></p>

### Data flow

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-02/images/data-flow.png" alt="Data flow" width="900"></p>

## Data model

| Table | Type | Fields |
|---|---|---|
| `u_assignment_rule` | Custom | u_category (String), u_assignment_group (Reference sys_user_group), u_active (True/False), u_order (Integer) |
| `incident` | Native | category, assignment_group, assigned_to |
| `sys_user_grmember` | Native | user, group |

### Relationships

<p align="center"><img src="https://pawan9-sudo.github.io/servicenow-student-project-hub/readmes/project-02/images/tables.png" alt="Table relationships" width="733"></p>

## Setup and installation

### Prerequisites

- A ServiceNow PDI from https://developer.servicenow.com with admin access
- The elevated `security_admin` role for any ACL changes
- A GitHub account

### Prepare the instance

1. Sign in to the PDI and note the release name. State values and plugin availability can differ by release.
2. Go to **System Update Sets > Local Update Sets** and create update set `STU_02`.
3. Make `STU_02` the current update set before building. The project uses global scope and `u_` names.

### Build steps

1. Create table `u_assignment_rule` (System Definition > Tables) with the fields in data-model.md
2. Create groups with 2+ active members
3. Add rules, then create the Script Include and Business Rule
4. Disable overlapping native assignment rules while testing

## Implementation

### Components

| File | Where and when it runs |
|---|---|
| `src/script-includes/AssignmentEngine.js` | Script Include · Name: AssignmentEngine · Client callable: false |
| `src/business-rules/auto_assign.js` | Business Rule · Table: incident · When: before · Insert · Order: 200 · Condition: Assignment group is empty |

### Flow Designer

Flow alternative: trigger Record Created on Incident; action Look Up Record on u_assignment_rule; action Update Record. Use either the flow or the Business Rule, never both.

### Source code

<details>
<summary><b>src/business-rules/auto_assign.js</b></summary>

```javascript
/*
 * Business Rule | Table: incident | When: before | Insert | Order: 200 | Condition: Assignment group is empty
 */
(function executeRule(current, previous) {
    var engine = new AssignmentEngine();
    var groupId = engine.findGroup(current.getValue('category'));
    if (!groupId) {
        gs.info('AssignmentEngine: no rule for category ' + current.getValue('category'));
        return;
    }
    current.setValue('assignment_group', groupId);
    if (current.assigned_to.nil()) {
        var userId = engine.leastLoadedMember(groupId);
        if (userId) {
            current.setValue('assigned_to', userId);
        }
    }
})(current, previous);
```

</details>

<details>
<summary><b>src/script-includes/AssignmentEngine.js</b></summary>

```javascript
/*
 * Script Include | Name: AssignmentEngine | Client callable: false
 */
var AssignmentEngine = Class.create();
AssignmentEngine.prototype = {
    initialize: function() {},

    findGroup: function(category) {
        var rule = new GlideRecord('u_assignment_rule');
        rule.addQuery('u_category', category);
        rule.addQuery('u_active', true);
        rule.orderBy('u_order');
        rule.setLimit(1);
        rule.query();
        return rule.next() ? rule.getValue('u_assignment_group') : '';
    },

    leastLoadedMember: function(groupId) {
        var best = '';
        var bestCount = Number.MAX_VALUE;
        var member = new GlideRecord('sys_user_grmember');
        member.addQuery('group', groupId);
        member.addQuery('user.active', true);
        member.query();
        while (member.next()) {
            var userId = member.getValue('user');
            var agg = new GlideAggregate('incident');
            agg.addActiveQuery();
            agg.addQuery('assigned_to', userId);
            agg.addAggregate('COUNT');
            agg.query();
            var count = agg.next() ? parseInt(agg.getAggregate('COUNT'), 10) : 0;
            if (count < bestCount) {
                best = userId;
                bestCount = count;
            }
        }
        return best;
    },

    type: 'AssignmentEngine'
};
```

</details>

## Security

u_assignment_rule: read for `itil`; create, write, delete for `admin` only.

## Sample data

Fictitious data. Create any referenced users, groups or CIs before loading it.

`sample-data/assignment_rules.csv`

| u_category | u_assignment_group | u_order | u_active |
|---|---|---|---|
| hardware | Hardware | 100 | true |
| software | Software | 100 | true |
| network | Network | 100 | true |

## Testing and results

The expected results describe the intended behaviour. Fill in the actual result and status after running each test in the PDI.

| ID | Type | Test steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | Positive | Insert hardware incident | Hardware group and least-loaded member set | _To be filled after testing_ | Not run |
| TC02 | Positive | Give one member 3 open tickets, insert another | Ticket goes to a different member | _To be filled after testing_ | Not run |
| TC03 | Negative | Insert with category that has no rule | Stays unassigned; system log entry | _To be filled after testing_ | Not run |
| TC04 | Negative | Insert with group already filled | Group is not changed | _To be filled after testing_ | Not run |

### Results summary

| Total tests | Passed | Failed | Not run |
|---|---|---|---|
| 4 | 0 | 0 | 4 |

### Expected outcome

When all tests pass, the solution should meet these goals:

- Admin maintains category-to-group rules
- Do not overwrite an assignment group already chosen
- Assign the group member with the fewest active incidents
- Leave the ticket unassigned and log it if no rule matches

**My observed outcome:** _Write two or three lines about what you saw in your instance._

## Screenshots

Save your own screenshots in the `screenshots` folder with these file names, then remove the `<!--` and `-->` around each image line.

### Update set

_Add `screenshots/01-update-set.png`_

<!-- ![Update set](screenshots/01-update-set.png) -->

### Table or form configuration

_Add `screenshots/02-configuration.png`_

<!-- ![Table or form configuration](screenshots/02-configuration.png) -->

### Script record

_Add `screenshots/03-script.png`_

<!-- ![Script record](screenshots/03-script.png) -->

### Security configuration

_Add `screenshots/04-security.png`_

<!-- ![Security configuration](screenshots/04-security.png) -->

### Positive test result

_Add `screenshots/05-positive-test.png`_

<!-- ![Positive test result](screenshots/05-positive-test.png) -->

### Negative test result

_Add `screenshots/06-negative-test.png`_

<!-- ![Negative test result](screenshots/06-negative-test.png) -->

## Issues and troubleshooting

### Common issues and fixes

| Issue | Likely cause | Fix |
|---|---|---|
| A script does not run | Wrong table, condition or trigger, or the record is inactive | Compare the record with the Components table and check that Active is ticked |
| A field or table is not found | A custom name differs from the data model | Match names exactly, including the `u_` prefix |
| A Script Include is undefined | The name or scope does not match | Use the exact name in the file header and the same scope |
| A reference field is empty | The user, group or CI does not exist | Create the referenced record first |
| A user cannot see or edit a record | Missing role or an ACL blocks access | Impersonate the user and check roles and ACLs |
| Changes are missing from the update set | `STU_02` was not current | Make it current and move or redo the changes |

### Where to look

Read messages shown on the form, then System Logs > System Log > All. Use Script Debugger for server scripts and the browser console for client scripts.

### Issues I faced

| # | Problem | Cause | Solution |
|---|---|---|---|
| 1 | _Add your issue_ | _Add the cause_ | _Add your fix_ |

## Project tasks

These tasks can also be created as GitHub Issues.

- [ ] Set up the PDI and update set
- [ ] Create table `u_assignment_rule` (System Definition > Tables) with the fields in data-model.md
- [ ] Create groups with 2+ active members
- [ ] Add rules, then create the Script Include and Business Rule
- [ ] Disable overlapping native assignment rules while testing
- [ ] Run all test cases and record results
- [ ] Add screenshots and finalise the README

## Deployment

1. System Update Sets > Local Update Sets: create `STU_02` and make it current **before** building.
2. Build. Scripts and tables are captured; test data, users and groups generally are not.
3. Mark Complete, then Export to XML.
4. Review the XML for secrets or personal data before committing it here.

## Demonstration

1. State the business problem.
2. Show the data model.
3. Run one positive test: Insert hardware incident.
4. Run one negative test: Insert with category that has no rule.
5. Explain one script and one limitation.

## Limitations and future work

- Counting per member is fine for small groups; it will not scale to very large ones
- No shift, skill or leave awareness

### Future work

Start only after all MVP tests pass. Add one improvement that addresses a limitation below.

## Disclaimer

This is an academic learning project built from course starter material in a ServiceNow PDI. It is not a production or client deployment. ServiceNow is a trademark of ServiceNow, Inc.
