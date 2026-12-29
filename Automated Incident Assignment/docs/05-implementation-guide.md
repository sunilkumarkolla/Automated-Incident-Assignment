# Step-by-step configuration

Do this in **your** Personal Developer Instance. These steps expand the original implementation guide. They do not prove the application works until you test it.

## Common setup
1. Request a free PDI at https://developer.servicenow.com and sign in as admin.
2. Note your release name. State values and plugin availability can differ by release.
3. These materials use global scope and `u_` names, as the source does.
4. Create update set `STU_02` and make it current before you build.
5. ACL edits need the elevated `security_admin` role.
6. Export your update set often. PDIs hibernate.

## Original implementation guide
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


## Copy-paste script examples
Paste each script into the record type named in its header. After pasting, save the record and run the test cases. If your release rejects a field name or state value, record the difference. Do not invent a passing result.

### `src/business-rules/auto_assign.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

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

### `src/script-includes/AssignmentEngine.js`

Copy this source into the ServiceNow record named in the file header. Syntax was checked. It has not been run in a ServiceNow instance.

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


## Sample data
Load sample files only after the referenced groups, users or CIs exist in your instance. The sample files use fictitious values.

## What you must do yourself
- Create the records in the instance
- Confirm each positive and negative test
- Capture screenshots
- Write what failed and what you changed
