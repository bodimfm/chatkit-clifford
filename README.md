# ChatKit Starter Template

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![NextJS](https://img.shields.io/badge/Built_with-NextJS-blue)
![OpenAI API](https://img.shields.io/badge/Powered_by-OpenAI_API-orange)

This repository is the simplest way to bootstrap a [ChatKit](http://openai.github.io/chatkit-js/) application. It ships with a minimal Next.js UI, the ChatKit web component, and a ready-to-use session endpoint so you can experiment with OpenAI-hosted workflows built using [Agent Builder](https://platform.openai.com/agent-builder).

## What You Get

- Next.js app with `<openai-chatkit>` web component and theming controls
- API endpoint for creating a session at [`app/api/create-session/route.ts`](app/api/create-session/route.ts)
- OpenAI Agents SDK integration with Clifford agent (GRC risk analysis)
- API endpoint for running agent workflows at [`app/api/run-agent/route.ts`](app/api/run-agent/route.ts)
- Config file for starter prompts, theme, placeholder text, and greeting message

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Copy the example file and fill in the required values:

```bash
cp .env.example .env.local
```

You can get your workflow id from the [Agent Builder](https://platform.openai.com/agent-builder) interface, after clicking "Publish":

<img src="./public/docs/workflow.jpg" width=500 />

You can get your OpenAI API key from the [OpenAI API Keys](https://platform.openai.com/api-keys) page.

### 3. Configure ChatKit credentials

Update `.env.local` with the variables that match your setup.

- `OPENAI_API_KEY` — API key created **within the same org & project as your Agent Builder**
- `NEXT_PUBLIC_CHATKIT_WORKFLOW_ID` — the workflow you created in [Agent Builder](https://platform.openai.com/agent-builder)
- (optional) `CHATKIT_API_BASE` - customizable base URL for the ChatKit API endpoint

### 4. Run the app

```bash
npm run dev
```

Visit `http://localhost:3000` and start chatting. Use the prompts on the start screen to verify your workflow connection, then customize the UI or prompt list in [`lib/config.ts`](lib/config.ts) and [`components/ChatKitPanel.tsx`](components/ChatKitPanel.tsx).

### 5. Deploy your app

```bash
npm run build
```

Before deploying your app, you need to verify the domain by adding it to the [Domain allowlist](https://platform.openai.com/settings/organization/security/domain-allowlist) on your dashboard.

## Using the Agents SDK

This template includes an integrated OpenAI Agents SDK workflow powered by the **Clifford** agent, which specializes in GRC (Governance, Risk, and Compliance) risk analysis.

### Agent Workflow

The agent workflow is defined in [`lib/agent-workflow.ts`](lib/agent-workflow.ts) and includes:

- **Clifford Agent**: Expert in risk management and compliance (ISO 27001, ISO 27701, NIST CSF, LGPD)
- **Tools**: File search, web search, code interpreter, and MCP (Supabase) integration
- **Structured Output**: Returns validated JSON conforming to a Zod schema

### Running the Agent

You can execute the agent workflow by making a POST request to `/api/run-agent`:

```bash
curl -X POST http://localhost:3000/api/run-agent \
  -H "Content-Type: application/json" \
  -d '{"input_text": "Analyze the risk of using unencrypted databases"}'
```

Example response:

```json
{
  "success": true,
  "data": {
    "output_text": "{\"descricao\":\"...\",\"probabilidade\":80,...}",
    "output_parsed": {
      "descricao": "Risk description...",
      "probabilidade": 80,
      "impacto": 90,
      "eficacia_controles": 40,
      "resposta_risco": "Mitigar",
      "situacao": "Identificado",
      "plano_acao": "Action plan...",
      "justificativa_resposta": "Justification...",
      "id_ameaca": [1, 2],
      "id_controle_iso27001": [6, 54],
      "id_controle_iso27701": [38],
      "id_controle_nist": [50, 54]
    }
  }
}
```

### Customizing the Agent

To customize the agent behavior:

1. Edit [`lib/agent-workflow.ts`](lib/agent-workflow.ts) to modify:
   - Agent instructions
   - Tools and capabilities
   - Output schema
   - Model settings

2. Update the API route at [`app/api/run-agent/route.ts`](app/api/run-agent/route.ts) to add:
   - Authentication
   - Rate limiting
   - Error handling
   - Response formatting

## Customization Tips

- Adjust starter prompts, greeting text, [chatkit theme](https://chatkit.studio/playground), and placeholder copy in [`lib/config.ts`](lib/config.ts).
- Update the event handlers inside [`components/ChatKitPanel.tsx`](components/ChatKitPanel.tsx) to integrate with your product analytics or storage.

## References

- [ChatKit JavaScript Library](http://openai.github.io/chatkit-js/)
- [OpenAI Agents SDK Documentation](https://openai.github.io/openai-agents-js/)
- [Advanced Self-Hosting Examples](https://github.com/openai/openai-chatkit-advanced-samples)
