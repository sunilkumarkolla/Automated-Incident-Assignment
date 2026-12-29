# Interview questions and answers

These answers come from the source project materials. Practise explaining them in your own words, using what you observed in your instance.

**Why GlideAggregate?**  
It counts in the database instead of looping every record.

**How do you avoid conflicting assignment logic?**  
One owner: rule, flow or AWA, plus a clear condition.

**Why a rules table and not hard-coded sys_ids?**  
Admins can change it without code; sys_ids differ between instances.

**What is Advanced Work Assignment?**  
Native capability that routes work by availability and capacity.

**What happens with a tie?**  
The first member returned wins.

## Demonstration outline from the source README
1. State the business problem.
2. Show the data model.
3. Run one positive test: Insert hardware incident.
4. Run one negative test: Insert with category that has no rule.
5. Explain one script and one limitation.
