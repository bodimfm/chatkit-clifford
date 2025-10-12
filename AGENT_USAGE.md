# OpenAI Agents SDK - Usage Guide

This guide explains how to use the integrated OpenAI Agents SDK in your ChatKit application.

## Quick Start

### 1. Set Up Your Environment

Make sure your `.env.local` file contains:

```bash
OPENAI_API_KEY=your-openai-api-key-here
NEXT_PUBLIC_CHATKIT_WORKFLOW_ID=wf_68ebc47992d08f90922150f003f080b100cff3e120383a46
```

Replace `your-openai-api-key-here` with your actual OpenAI API key.

### 2. Start the Development Server

```bash
npm run dev
```

### 3. Test the Agent API

#### Using curl:

```bash
curl -X POST http://localhost:3000/api/run-agent \
  -H "Content-Type: application/json" \
  -d '{
    "input_text": "Analyze o risco de não ter backup dos dados críticos da empresa"
  }'
```

#### Using JavaScript (fetch):

```javascript
async function runAgent(inputText) {
  const response = await fetch('http://localhost:3000/api/run-agent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      input_text: inputText
    })
  });

  const data = await response.json();
  return data;
}

// Example usage
runAgent('Analyze the risk of SQL injection in web applications')
  .then(result => console.log(result))
  .catch(error => console.error(error));
```

## Agent Capabilities

The **Clifford** agent has the following capabilities:

### Tools Available:
1. **File Search** - Search through uploaded documents
2. **Web Search** - Search the web for current information
3. **Code Interpreter** - Execute Python code for analysis
4. **MCP (Supabase)** - Access to Supabase database

### Output Schema:

The agent returns structured data with the following fields:

```typescript
{
  descricao: string;                    // Risk description (max 400 chars)
  probabilidade: number;                // Probability (0-100)
  impacto: number;                      // Impact (0-100)
  eficacia_controles: number;           // Control effectiveness (0-100)
  resposta_risco: "Mitigar" | "Aceitar" | "Transferir" | "Evitar";
  situacao: "Identificado" | "Em tratamento" | "Tratado" | "Aceito";
  plano_acao: string;                   // Action plan
  justificativa_resposta: string;       // Response justification
  id_ameaca: number[];                  // Threat IDs (max 3)
  id_controle_iso27001: number[];       // ISO 27001 control IDs (max 3)
  id_controle_iso27701: number[];       // ISO 27701 control IDs (max 3)
  id_controle_nist: number[];           // NIST CSF control IDs (max 3)
}
```

## Example Prompts

Try these example prompts to test the agent:

### Risk Analysis Examples:

1. **Data Security Risk**:
   ```
   Analise o risco de vazamento de dados pessoais devido à falta de criptografia
   ```

2. **Compliance Risk**:
   ```
   Analyze the risk of non-compliance with LGPD due to inadequate consent mechanisms
   ```

3. **Third-Party Risk**:
   ```
   Avalie o risco de comprometimento através de fornecedores sem due diligence
   ```

4. **Infrastructure Risk**:
   ```
   Analyze the risk of ransomware attacks on critical systems without proper backup
   ```

## Integration with ChatKit

To integrate the agent with your ChatKit interface:

1. **Add a custom button** in your ChatKit panel
2. **Call the agent API** when users need risk analysis
3. **Display the results** in a formatted view

Example integration in React:

```typescript
import { useState } from 'react';

function RiskAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyzeRisk = async (riskDescription: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/run-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input_text: riskDescription })
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error analyzing risk:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={() => analyzeRisk('Sample risk')}>
        Analyze Risk
      </button>
      {loading && <p>Analyzing...</p>}
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
```

## Advanced Configuration

### Modifying Agent Instructions

Edit [`lib/agent-workflow.ts`](lib/agent-workflow.ts) to customize:

```typescript
const clifford = new Agent({
  name: "Clifford",
  instructions: `Your custom instructions here...`,
  model: "gpt-5",
  tools: [...],
  outputType: CliffordSchema,
  modelSettings: {
    reasoning: {
      effort: "medium" // or "low" or "high"
    },
    store: true
  }
});
```

### Adding New Tools

```typescript
import { customTool } from "@openai/agents";

const myCustomTool = customTool({
  name: "my_tool",
  description: "Description of what it does",
  parameters: z.object({
    param1: z.string(),
  }),
  execute: async (params) => {
    // Your tool logic here
    return { result: "success" };
  }
});

// Add to agent tools array
tools: [fileSearch, webSearch, myCustomTool]
```

## Troubleshooting

### Common Issues:

1. **Missing API Key Error**:
   - Ensure `OPENAI_API_KEY` is set in `.env.local`
   - Restart the dev server after adding environment variables

2. **Agent Timeout**:
   - Increase `maxDuration` in [`app/api/run-agent/route.ts`](app/api/run-agent/route.ts)
   - Default is 60 seconds

3. **Invalid Output**:
   - Check that your prompt provides enough context
   - Review the agent's instructions in [`lib/agent-workflow.ts`](lib/agent-workflow.ts)

4. **MCP Connection Issues**:
   - Verify Supabase credentials are correct
   - Check network connectivity to MCP server

## Next Steps

- Integrate the agent with your ChatKit UI
- Add authentication to the `/api/run-agent` endpoint
- Implement rate limiting for production use
- Store agent results in your database
- Create a dashboard to visualize risk analysis results

## Resources

- [OpenAI Agents SDK Documentation](https://openai.github.io/openai-agents-js/)
- [Agent Builder Platform](https://platform.openai.com/agent-builder)
- [Zod Schema Validation](https://zod.dev/)
