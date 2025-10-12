# Project Structure

```
openai-chatkit-starter-app/
├── app/
│   ├── api/
│   │   ├── create-session/
│   │   │   └── route.ts              # ChatKit session creation endpoint
│   │   └── run-agent/
│   │       └── route.ts              # 🆕 Agent execution endpoint
│   ├── App.tsx                       # Main app component
│   ├── globals.css                   # Global styles
│   ├── layout.tsx                    # Root layout
│   └── page.tsx                      # Home page
│
├── components/
│   ├── ChatKitPanel.tsx             # ChatKit integration component
│   └── ErrorOverlay.tsx             # Error display component
│
├── hooks/
│   └── useColorScheme.ts            # Theme management hook
│
├── lib/
│   ├── agent-workflow.ts            # 🆕 Clifford agent implementation
│   └── config.ts                    # App configuration
│
├── public/
│   └── docs/                        # Documentation assets
│
├── node_modules/                    # Dependencies
│
├── .env.example                     # Environment variables template
├── .env.local                       # 🆕 Your environment variables (not in git)
├── .gitignore                       # Git ignore rules
│
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
│
├── README.md                        # 📝 Updated with Agents SDK info
├── AGENT_USAGE.md                   # 🆕 Agent usage guide
├── INSTALLATION_SUMMARY.md          # 🆕 Installation summary
├── PROJECT_STRUCTURE.md             # 🆕 This file
└── test-agent.js                    # 🆕 Test script
```

## Key Files Explained

### Core Agent Files

#### `lib/agent-workflow.ts`
The heart of the Agents SDK integration. Contains:
- **Clifford Agent** definition with instructions
- **Tools** configuration (file search, web search, code interpreter, MCP)
- **Zod Schema** for structured output validation
- **runWorkflow** function to execute the agent

#### `app/api/run-agent/route.ts`
REST API endpoint that:
- Accepts POST requests with `input_text`
- Validates request body
- Calls `runWorkflow()` from agent-workflow.ts
- Returns structured JSON response
- Handles errors and timeouts

### Configuration Files

#### `.env.local`
Environment variables (keep secret!):
```bash
OPENAI_API_KEY=sk-proj-...
NEXT_PUBLIC_CHATKIT_WORKFLOW_ID=wf_68ebc47992d08f90922150f003f080b100cff3e120383a46
```

#### `lib/config.ts`
ChatKit UI configuration:
- Starter prompts
- Greeting message
- Theme settings
- Placeholder text

### ChatKit Integration

#### `components/ChatKitPanel.tsx`
Main ChatKit component that:
- Manages ChatKit session
- Handles theme switching
- Processes client-side tools
- Manages error states

#### `app/api/create-session/route.ts`
Creates ChatKit sessions:
- Validates workflow ID
- Generates session tokens
- Manages user cookies

### Testing & Documentation

#### `test-agent.js`
Quick test script:
```bash
node test-agent.js
```

#### `AGENT_USAGE.md`
Complete guide on:
- How to use the agent API
- Example prompts
- Integration examples
- Troubleshooting

#### `INSTALLATION_SUMMARY.md`
Overview of:
- What was installed
- Configuration steps
- Architecture diagram
- Next steps

## API Endpoints

### ChatKit Endpoints

```
POST /api/create-session
```
Creates a new ChatKit session for the workflow.

**Request:**
```json
{
  "workflow": { "id": "wf_..." },
  "chatkit_configuration": {
    "file_upload": { "enabled": true }
  }
}
```

**Response:**
```json
{
  "client_secret": "cs_...",
  "expires_after": 3600
}
```

### Agent Endpoints

```
POST /api/run-agent
```
Executes the Clifford agent with the provided input.

**Request:**
```json
{
  "input_text": "Analyze the risk of..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "output_text": "{...}",
    "output_parsed": {
      "descricao": "...",
      "probabilidade": 80,
      "impacto": 90,
      ...
    }
  }
}
```

## Data Flow

### ChatKit Flow
```
User → ChatKit UI → /api/create-session → OpenAI API → ChatKit Session
```

### Agent Flow
```
Client → POST /api/run-agent → lib/agent-workflow.ts → OpenAI Agents SDK → GPT-5 + Tools → Structured Response
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | Your OpenAI API key |
| `NEXT_PUBLIC_CHATKIT_WORKFLOW_ID` | Yes | Workflow ID from Agent Builder |
| `CHATKIT_API_BASE` | No | Custom API base URL (default: https://api.openai.com) |

## NPM Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Technologies Used

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **OpenAI ChatKit** - Chat interface
- **OpenAI Agents SDK** - Agent orchestration
- **Zod** - Schema validation
- **Tailwind CSS 4** - Styling

## Customization Points

### 1. Agent Instructions
Edit `lib/agent-workflow.ts` → `clifford.instructions`

### 2. Agent Tools
Edit `lib/agent-workflow.ts` → `clifford.tools` array

### 3. Output Schema
Edit `lib/agent-workflow.ts` → `CliffordSchema`

### 4. ChatKit Theme
Edit `lib/config.ts` → `getThemeConfig()`

### 5. API Timeout
Edit `app/api/run-agent/route.ts` → `maxDuration`

## Common Tasks

### Add a new agent tool
```typescript
// In lib/agent-workflow.ts
import { customTool } from "@openai/agents";

const myTool = customTool({
  name: "my_tool",
  description: "What it does",
  parameters: z.object({ param: z.string() }),
  execute: async (params) => ({ result: "..." })
});

// Add to tools array
tools: [fileSearch, webSearch, myTool]
```

### Change the agent model
```typescript
// In lib/agent-workflow.ts
const clifford = new Agent({
  model: "gpt-4o", // or "gpt-5", "o1", etc.
  ...
});
```

### Add authentication to agent API
```typescript
// In app/api/run-agent/route.ts
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !validateToken(authHeader)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
  // ... rest of the code
}
```

## Security Considerations

1. ⚠️ **Never commit `.env.local`** - Contains API keys
2. 🔐 **Add authentication** to `/api/run-agent` for production
3. ⚡ **Implement rate limiting** to prevent abuse
4. 📊 **Log all requests** for audit trails
5. 🌐 **Add domain to allowlist** on OpenAI dashboard before deploying

## Deployment Checklist

- [ ] Set environment variables on hosting platform
- [ ] Add domain to OpenAI domain allowlist
- [ ] Enable authentication on `/api/run-agent`
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging
- [ ] Test agent workflow in production
- [ ] Set appropriate timeout values
- [ ] Review and adjust `maxDuration` settings

---

**Need help?** Check [AGENT_USAGE.md](AGENT_USAGE.md) or [README.md](README.md)
