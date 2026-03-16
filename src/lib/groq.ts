import { z } from "zod";

const IssueSchema = z.object({
  type: z.enum(["critical", "warning", "good"]),
  title: z.string(),
  description: z.string(),
});

const GroqResponseSchema = z.object({
  score: z.number().min(0).max(10),
  feedback: z.string(),
  issues: z.array(IssueSchema),
  suggestedFix: z.string(),
});

export async function callGroqApi(
  code: string,
  language: string,
  roastMode: "honest" | "sarcastic",
): Promise<z.infer<typeof GroqResponseSchema>> {
  const GROQ_API_KEY = process.env.GROQ_API_KEY;

  if (!GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY not configured");
  }

  const systemPrompt =
    roastMode === "sarcastic"
      ? `You are a senior developer who is sarcastically brutal. Critique this code as if you were extremely annoyed. Use funny analogies. Rate from 0-10 where 10 is absolutely terrible.`
      : `You are a helpful code reviewer. Provide constructive feedback. Rate from 0-10 where 10 is absolutely terrible.`;

  const userPrompt = `Analyze this code and respond ONLY with valid JSON (no markdown):

{
  "score": number,
  "feedback": "summary in 1 sentence",
  "issues": [{"type": "critical|warning|good", "title": "...", "description": "..."}],
  "suggestedFix": "corrected code"
}

Language: ${language}
Code:
\`\`\`
${code}
\`\`\``;

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;

  try {
    const parsed = JSON.parse(content);
    return GroqResponseSchema.parse(parsed);
  } catch {
    throw new Error("Failed to parse Groq response");
  }
}
