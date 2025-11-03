# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js Application                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │
│  │   Frontend   │  │   API Routes │  │  AMD Strategies   │ │
│  │   (React)    │  │  (Server)    │  │    (Factory)      │ │
│  └──────────────┘  └──────────────┘  └──────────────────┘ │
└──────────────┬─────────────────────────────┬────────────────┘
               │                             │
      ┌────────┴────────┐          ┌────────┴────────┐
      │                 │          │                 │
┌─────▼─────┐   ┌──────▼──────┐  ┌▼──────┐   ┌──────▼──────┐
│  Twilio   │   │  PostgreSQL │  │ Python│   │   Gemini     │
│   API     │   │  Database   │  │  ML   │   │    API       │
│           │   │             │  │Service│   │              │
└───────────┘   └─────────────┘  └───────┘   └──────────────┘
```

## Data Flow

### 1. Call Initiation
```
User → Dial Interface → API Route → Twilio → Call Started
```

### 2. AMD Detection Flow
```
Twilio Call → Webhook/Callback → AMD Strategy → Result → Database
                              ↓
                    Real-time UI Update
```

### 3. Strategy-Specific Flows

**Twilio Native:**
```
Call → Twilio AMD → Status Callback → Update DB
```

**Jambonz:**
```
Call → Jambonz SIP → AMD Webhook → Update DB
```

**Hugging Face:**
```
Call → Media Stream → Python Service → Model Inference → Update DB
```

**Gemini:**
```
Call → Media Stream → Gemini API → Audio Analysis → Update DB
```

## Key Design Decisions

1. **Separate Python Service**: Isolates ML model inference, allows independent scaling
2. **Factory Pattern for AMD**: Easy to add new strategies, testable, modular
3. **WebSocket Media Streams**: Real-time processing for Hugging Face/Gemini
4. **PostgreSQL**: ACID transactions for call logs, strong consistency
5. **Rate Limiting**: Prevents abuse, protects Twilio API quota

## Security Considerations

- Input validation with Zod schemas
- Rate limiting via Upstash Redis
- Session-based authentication
- HTTPS required for webhooks
- SQL injection protection via Prisma

## Scalability

- Stateless API routes (can scale horizontally)
- Separate ML service (can scale independently)
- Database connection pooling (Prisma)
- Caching opportunities (call history, user sessions)

