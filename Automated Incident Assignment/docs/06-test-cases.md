# Test cases and expected results

Fill **Actual result** and **Pass/Fail** yourself after you run the test in your PDI. Empty cells mean the test has not been run.

| ID | Type | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| TC01 | Positive | Insert hardware incident | Hardware group and least-loaded member set |  |  |
| TC02 | Positive | Give one member 3 open tickets, insert another | Ticket goes to a different member |  |  |
| TC03 | Negative | Insert with category that has no rule | Stays unassigned; system log entry |  |  |
| TC04 | Negative | Insert with group already filled | Group is not changed |  |  |

## How to record a result
1. Note the instance release.
2. Perform the steps exactly.
3. Write what the instance actually did.
4. If the result differs from the expected result, keep the failure and fix the configuration. Do not rewrite the expected result to match a failure.
