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
