import { eq } from "drizzle-orm";
import { ImageResponse } from "next/og";
import { db } from "@/db";
import { submissions } from "@/db/schema";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const [roast] = await db
      .select()
      .from(submissions)
      .where(eq(submissions.id, id));

    if (!roast) {
      return new Response("Not Found", { status: 404 });
    }

    const score = roast.score / 10;

    let feedbackText = roast.feedback;
    try {
      const feedback = JSON.parse(roast.feedback);
      feedbackText = feedback.feedback || roast.feedback;
    } catch {
      // Use raw feedback if not JSON
    }

    const quote = feedbackText;
    const truncatedQuote =
      quote.length > 80 ? quote.slice(0, 80) + "..." : quote;

    const verdict =
      score <= 30
        ? "excellent"
        : score <= 50
          ? "decent"
          : score <= 70
            ? "needs_work"
            : "needs_serious_help";
    const lines = roast.code.split("\n").length;

    return new ImageResponse(
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          height: "100%",
          width: "100%",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 28,
          }}
        >
          <span style={{ color: "#10B981", fontSize: 24, fontWeight: 700 }}>
            &gt;
          </span>
          <span style={{ color: "#f2f3f0", fontSize: 20, fontWeight: 500 }}>
            devroast
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 4,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              color: "#F59E0B",
              fontSize: 160,
              fontWeight: 900,
              lineHeight: 1,
            }}
          >
            {score.toFixed(1)}
          </span>
          <span style={{ color: "#6B7280", fontSize: 56 }}>/10</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#EF4444",
            }}
          />
          <span style={{ color: "#EF4444", fontSize: 20 }}>
            {verdict.replace("_", " ")}
          </span>
        </div>

        <span style={{ color: "#6B7280", fontSize: 16, marginBottom: 28 }}>
          lang: {roast.language} · {lines} lines
        </span>

        <span
          style={{
            color: "#f2f3f0",
            fontSize: 22,
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          "{truncatedQuote}"
        </span>
      </div>,
      {
        width: 1200,
        height: 630,
      },
    );
  } catch (error) {
    console.error("OG image error:", error);
    return new Response("Internal Error", { status: 500 });
  }
}
