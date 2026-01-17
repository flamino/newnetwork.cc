# Database Schema Documentation

This document describes the database schema and relationships using Mermaid diagrams.

## Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS ||--o{ POSTS : creates
    USERS ||--o{ COMMENTS : writes
    POSTS ||--o{ COMMENTS : has
    POSTS }o--|| CATEGORIES : belongs_to
    POSTS }o--o{ TAGS : tagged_with
    
    USERS {
        string id PK
        string email UK
        string username UK
        string password_hash
        datetime created_at
        datetime updated_at
    }
    
    SESSIONS {
        string id PK
        string user_id FK
        string token
        datetime expires_at
        datetime created_at
    }
    
    POSTS {
        string id PK
        string user_id FK
        string category_id FK
        string title
        text content
        string status
        datetime created_at
        datetime updated_at
    }
    
    COMMENTS {
        string id PK
        string user_id FK
        string post_id FK
        text content
        datetime created_at
        datetime updated_at
    }
    
    CATEGORIES {
        string id PK
        string name UK
        string slug UK
        text description
        datetime created_at
    }
    
    TAGS {
        string id PK
        string name UK
        string slug UK
        datetime created_at
    }
```

## Database Query Flow

```mermaid
sequenceDiagram
    participant App as Application
    participant Service as Service Layer
    participant ORM as ORM/Query Builder
    participant DB as Database
    participant Cache as Cache Layer
    
    App->>Service: Request Data
    Service->>Cache: Check Cache
    alt Cache Hit
        Cache-->>Service: Cached Data
        Service-->>App: Return Data
    else Cache Miss
        Service->>ORM: Build Query
        ORM->>DB: Execute Query
        DB-->>ORM: Query Results
        ORM-->>Service: Formatted Data
        Service->>Cache: Store in Cache
        Service-->>App: Return Data
    end
```

## Transaction Flow

```mermaid
flowchart TD
    Start([Start Transaction]) --> Begin[Begin Transaction]
    Begin --> Op1[Operation 1]
    Op1 -->|Success| Op2[Operation 2]
    Op1 -->|Fail| Rollback[Rollback Transaction]
    Op2 -->|Success| Op3[Operation 3]
    Op2 -->|Fail| Rollback
    Op3 -->|Success| Commit[Commit Transaction]
    Op3 -->|Fail| Rollback
    Commit --> End([Transaction Complete])
    Rollback --> Error([Transaction Failed])
```

## Data Migration Flow

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Migrate as Migration Tool
    participant DB as Database
    participant Backup as Backup System
    
    Dev->>Migrate: Create Migration
    Migrate->>Backup: Backup Database
    Backup-->>Migrate: Backup Complete
    Migrate->>DB: Run Migration Up
    DB-->>Migrate: Migration Status
    alt Migration Success
        Migrate-->>Dev: Migration Complete
    else Migration Failure
        Migrate->>Backup: Restore from Backup
        Backup-->>Migrate: Restore Complete
        Migrate-->>Dev: Migration Failed - Rolled Back
    end
```
