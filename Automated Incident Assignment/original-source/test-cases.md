# Test cases: Automated Incident Assignment

Fill in the last two columns yourself.

| ID | Type | Steps | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| TC01 | Positive | Insert hardware incident | Hardware group and least-loaded member set |  |  |
| TC02 | Positive | Give one member 3 open tickets, insert another | Ticket goes to a different member |  |  |
| TC03 | Negative | Insert with category that has no rule | Stays unassigned; system log entry |  |  |
| TC04 | Negative | Insert with group already filled | Group is not changed |  |  |
