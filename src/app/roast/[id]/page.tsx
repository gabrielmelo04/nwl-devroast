import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { RoastClient } from "./roast-client";

interface RoastPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: RoastPageProps): Promise<Metadata> {
  const { id } = await params;

  const [roast] = await db
    .select()
    .from(submissions)
    .where(eq(submissions.id, id));

  if (!roast) {
    return {
      title: "devroast - Roast Not Found",
    };
  }

  const score = roast.score / 10;
  const verdict =
    score <= 30
      ? "excellent"
      : score <= 50
        ? "decent"
        : score <= 70
          ? "needs_work"
          : "needs_serious_help";

  let feedbackText = roast.feedback;
  try {
    const feedback = JSON.parse(roast.feedback);
    feedbackText = feedback.feedback || roast.feedback;
  } catch {
    // Use raw feedback if not JSON
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  return {
    title: `devroast - ${verdict}`,
    description: feedbackText.slice(0, 100),
    openGraph: {
      title: `devroast - ${verdict}`,
      description: feedbackText.slice(0, 100),
      type: "article",
      url: `${baseUrl}/roast/${id}`,
      images: [
        {
          url: `${baseUrl}/api/og/${id}`,
          width: 1200,
          height: 630,
          alt: `Roast result: ${score}/10 - ${verdict}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `devroast - ${verdict}`,
      description: feedbackText.slice(0, 100),
      images: [`${baseUrl}/api/og/${id}`],
    },
  };
}

export default async function RoastPage({ params }: RoastPageProps) {
  const { id } = await params;
  return <RoastClient id={id} />;
}
