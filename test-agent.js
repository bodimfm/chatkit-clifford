/**
 * Test script for the OpenAI Agents SDK integration
 *
 * Usage:
 *   node test-agent.js
 *
 * This script will test the agent API endpoint locally.
 */

async function testAgent() {
  const testInput = "Analise o risco de não implementar autenticação multifator (MFA) nos sistemas críticos";

  console.log("🚀 Testing OpenAI Agents SDK Integration\n");
  console.log("Input:", testInput);
  console.log("\n⏳ Sending request to agent...\n");

  try {
    const response = await fetch('http://localhost:3000/api/run-agent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        input_text: testInput
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();

    console.log("✅ Success!\n");
    console.log("Response:");
    console.log(JSON.stringify(data, null, 2));

    if (data.success && data.data.output_parsed) {
      console.log("\n📊 Parsed Risk Analysis:");
      console.log("━".repeat(60));
      const result = data.data.output_parsed;

      console.log(`\n📝 Description: ${result.descricao}`);
      console.log(`\n📈 Metrics:`);
      console.log(`   • Probability: ${result.probabilidade}%`);
      console.log(`   • Impact: ${result.impacto}%`);
      console.log(`   • Control Effectiveness: ${result.eficacia_controles}%`);

      console.log(`\n🎯 Risk Response: ${result.resposta_risco}`);
      console.log(`📍 Status: ${result.situacao}`);

      console.log(`\n📋 Action Plan:\n${result.plano_acao}`);
      console.log(`\n💭 Justification:\n${result.justificativa_resposta}`);

      console.log(`\n🔗 Control References:`);
      console.log(`   • Threats: ${result.id_ameaca.join(', ')}`);
      console.log(`   • ISO 27001: ${result.id_controle_iso27001.join(', ')}`);
      console.log(`   • ISO 27701: ${result.id_controle_iso27701.join(', ')}`);
      console.log(`   • NIST CSF: ${result.id_controle_nist.join(', ')}`);

      console.log("\n" + "━".repeat(60));
    }

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    console.error("\nTroubleshooting:");
    console.error("1. Make sure the dev server is running: npm run dev");
    console.error("2. Check that .env.local has OPENAI_API_KEY set");
    console.error("3. Verify the API endpoint is accessible at http://localhost:3000/api/run-agent");
    process.exit(1);
  }
}

// Check if running in Node.js
if (typeof fetch === 'undefined') {
  console.error("❌ This script requires Node.js 18+ with native fetch support");
  console.error("   Please upgrade your Node.js version or use node --experimental-fetch");
  process.exit(1);
}

testAgent();
