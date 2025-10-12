import { NextRequest, NextResponse } from "next/server";
import { runWorkflow } from "@/lib/agent-workflow";

export const runtime = "nodejs";
export const maxDuration = 60; // 60 seconds max execution time

interface RunAgentRequestBody {
  input_text: string;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    // Check for API key
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      return NextResponse.json(
        { error: "Missing OPENAI_API_KEY environment variable" },
        { status: 500 }
      );
    }

    // Parse request body
    const body = await request.json() as RunAgentRequestBody;

    if (!body.input_text || typeof body.input_text !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid input_text field" },
        { status: 400 }
      );
    }

    if (process.env.NODE_ENV !== "production") {
      console.info("[run-agent] Processing request", {
        inputLength: body.input_text.length,
      });
    }

    // Run the agent workflow
    const result = await runWorkflow({
      input_as_text: body.input_text,
    });

    if (process.env.NODE_ENV !== "production") {
      console.info("[run-agent] Workflow completed successfully");
    }

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("[run-agent] Error executing workflow", error);

    const errorMessage = error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { error: "Method Not Allowed. Use POST." },
    { status: 405 }
  );
}
