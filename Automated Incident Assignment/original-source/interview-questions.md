# Interview questions: Automated Incident Assignment

**1. Why GlideAggregate?**
It counts in the database instead of looping every record.

**2. How do you avoid conflicting assignment logic?**
One owner: rule, flow or AWA, plus a clear condition.

**3. Why a rules table and not hard-coded sys_ids?**
Admins can change it without code; sys_ids differ between instances.

**4. What is Advanced Work Assignment?**
Native capability that routes work by availability and capacity.

**5. What happens with a tie?**
The first member returned wins.
