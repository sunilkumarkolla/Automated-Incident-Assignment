# Technical architecture

The diagrams below are the architecture diagrams supplied with this project.

# Architecture: Automated Incident Assignment

## System
```mermaid
flowchart LR
  U["User or agent"] --> UI["Form, portal or catalog"]
  UI --> L["Server logic and flows"]
  L --> DB[("ServiceNow tables")]
  L --> N["Notifications and logs"]
  SEC["Roles and ACLs"] -.-> DB
```

## Data Flow
```mermaid
flowchart LR
  I["Input"] --> V["Validate"]
  V -->|valid| P["Process"]
  V -->|invalid| E["Error message"]
  P --> T[("u_assignment_rule")]
  T --> R["Lists, reports, notifications"]
```

## Tables
```mermaid
erDiagram
  sys_user_group ||--o{ u_assignment_rule : "target"
  sys_user_group ||--o{ sys_user_grmember : "has"
  sys_user ||--o{ sys_user_grmember : "joins"
  sys_user_group ||--o{ incident : "owns"
```

## Workflow
```mermaid
flowchart TD
  S0["Incident inserted"]
  S1["Group empty?"]
  S2["Find rule by category"]
  S3["Count open work per member"]
  S4["Assign group and member"]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```


## Modules involved
- Incident Management
- Groups and membership

## Technologies used
- Assignment rules table
- Script Includes
- GlideAggregate
- Business Rules
- ServiceNow Personal Developer Instance
- JavaScript
- Mermaid
- Git and GitHub
