# Data model: Automated Incident Assignment

| Table | Type | Fields |
|---|---|---|
| `u_assignment_rule` | Custom | u_category (String), u_assignment_group (Reference sys_user_group), u_active (True/False), u_order (Integer) |
| `incident` | Native | category, assignment_group, assigned_to |
| `sys_user_grmember` | Native | user, group |

## Relationships
```mermaid
erDiagram
  sys_user_group ||--o{ u_assignment_rule : "target"
  sys_user_group ||--o{ sys_user_grmember : "has"
  sys_user ||--o{ sys_user_grmember : "joins"
  sys_user_group ||--o{ incident : "owns"
```

