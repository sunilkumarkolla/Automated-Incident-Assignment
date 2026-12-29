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
