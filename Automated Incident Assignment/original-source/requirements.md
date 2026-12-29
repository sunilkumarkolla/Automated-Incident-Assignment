# Requirements: Automated Incident Assignment

## Business use case
Manual triage delays tickets. New incidents should reach the right group and the least-loaded member.

## Functional requirements
1. Admin maintains category-to-group rules
2. Do not overwrite an assignment group already chosen
3. Assign the group member with the fewest active incidents
4. Leave the ticket unassigned and log it if no rule matches

## Advanced extension
Start only after all MVP tests pass. Add one improvement that addresses a limitation below.

## Limitations
- Counting per member is fine for small groups; it will not scale to very large ones
- No shift, skill or leave awareness
