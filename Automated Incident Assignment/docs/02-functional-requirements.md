# Functional requirements

## Requirements from the source project
1. Admin maintains category-to-group rules
2. Do not overwrite an assignment group already chosen
3. Assign the group member with the fewest active incidents
4. Leave the ticket unassigned and log it if no rule matches

## Limitations stated in the source
- Counting per member is fine for small groups; it will not scale to very large ones
- No shift, skill or leave awareness

## Out of scope unless you add a tested extension
- Licensed products named in the capability class
- External systems named as advanced or D-class work
- Any result that you have not observed in your own instance
