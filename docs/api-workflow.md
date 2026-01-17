# API Workflow Documentation

This document describes the API request/response workflows using Mermaid diagrams.

## Standard API Request Flow

```mermaid
sequenceDiagram
    participant Client
    participant Middleware
    participant API as API Route Handler
    participant Service as Service Layer
    participant DB as Database
    participant Response
    
    Client->>Middleware: HTTP Request
    Middleware->>Middleware: Authentication Check
    Middleware->>Middleware: Request Validation
    alt Valid Request
        Middleware->>API: Forward Request
        API->>Service: Process Business Logic
        Service->>DB: Database Operation
        DB-->>Service: Data Result
        Service->>Service: Transform Data
        Service-->>API: Processed Result
        API->>Response: Format Response
        Response-->>Client: JSON Response (200)
    else Invalid Request
        Middleware-->>Client: Error Response (400/401)
    else Database Error
        Service-->>API: Error
        API-->>Client: Error Response (500)
    end
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Client
    participant AuthAPI as Auth API Route
    participant AuthService as Auth Service
    participant DB as Database
    participant Session as Session Store
    
    User->>Client: Login Credentials
    Client->>AuthAPI: POST /api/auth/login
    AuthAPI->>AuthService: Validate Credentials
    AuthService->>DB: Query User
    DB-->>AuthService: User Data
    AuthService->>AuthService: Verify Password
    alt Valid Credentials
        AuthService->>Session: Create Session
        AuthService->>AuthService: Generate JWT Token
        AuthService-->>AuthAPI: Auth Token
        AuthAPI-->>Client: Success + Token
        Client->>Client: Store Token
        Client-->>User: Authenticated
    else Invalid Credentials
        AuthService-->>AuthAPI: Error
        AuthAPI-->>Client: 401 Unauthorized
        Client-->>User: Login Failed
    end
```

## Protected Route Flow

```mermaid
sequenceDiagram
    participant Client
    participant Middleware
    participant API as Protected API Route
    participant AuthService as Auth Service
    participant Service as Business Service
    participant DB as Database
    
    Client->>Middleware: Request with Token
    Middleware->>AuthService: Verify Token
    AuthService->>AuthService: Decode & Validate
    alt Valid Token
        AuthService-->>Middleware: User Info
        Middleware->>API: Forward Request
        API->>Service: Process Request
        Service->>DB: Query with User Context
        DB-->>Service: Data
        Service-->>API: Result
        API-->>Client: Success Response
    else Invalid/Expired Token
        AuthService-->>Middleware: Auth Error
        Middleware-->>Client: 401 Unauthorized
    end
```

## API Subdomain Request Flow

```mermaid
sequenceDiagram
    participant Client
    participant DNS as DNS/Server
    participant Middleware as Next.js Middleware
    participant Rewrite as URL Rewrite
    participant API as API Route Handler
    participant Response
    
    Client->>DNS: Request to api.newnetwork.cc/health
    DNS->>Middleware: Route to Application
    Middleware->>Middleware: Check Hostname
    alt API Subdomain Detected
        Middleware->>Rewrite: Rewrite /health to /api/health
        Rewrite->>API: Forward to /api/health
        API->>API: Process Request
        API->>Response: Generate Response
        Response-->>Client: JSON Response
    else Regular Domain
        Middleware->>Middleware: Continue Normal Routing
    end
```

## Health Check Flow

```mermaid
sequenceDiagram
    participant Client
    participant API as Health Check API
    participant System as System Resources
    participant Response
    
    Client->>API: GET /api/health
    API->>System: Check Server Status
    System-->>API: Server OK
    API->>System: Get Memory Usage
    System-->>API: Memory Stats
    API->>System: Get Uptime
    System-->>API: Uptime Value
    API->>API: Compile Health Data
    alt All Checks Pass
        API->>Response: Status: healthy (200)
        Response-->>Client: Health Check Response
    else Degraded Service
        API->>Response: Status: degraded (503)
        Response-->>Client: Degraded Status
    else Unhealthy
        API->>Response: Status: unhealthy (503)
        Response-->>Client: Unhealthy Status
    end
```

## Error Handling Flow

```mermaid
flowchart TD
    A[API Request] --> B{Request Valid?}
    B -->|No| C[Validation Error 400]
    B -->|Yes| D{Authenticated?}
    D -->|No| E[Auth Error 401]
    D -->|Yes| F{Authorized?}
    F -->|No| G[Forbidden Error 403]
    F -->|Yes| H[Process Request]
    H --> I{Service Success?}
    I -->|No| J{Error Type?}
    J -->|Not Found| K[404 Error]
    J -->|Server Error| L[500 Error]
    J -->|External API Error| M[502/503 Error]
    I -->|Yes| N[Success Response 200/201]
    C --> O[Error Handler]
    E --> O
    G --> O
    K --> O
    L --> O
    M --> O
    N --> P[Response Formatter]
    O --> P
    P --> Q[Client]
```
