import { NextResponse } from "next/server";
import { analyzeReview } from "@/lib/analyzer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const businessName = typeof body.businessName === "string" ? body.businessName : "";
    const reviews = Array.isArray(body.reviews) ? body.reviews : [];

    const sanitizedReviews = reviews
      .map((review: unknown) => (typeof review === "string" ? review.trim() : ""))
      .filter((review: string) => review.length > 0);

    if (sanitizedReviews.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one review." },
        { status: 400 },
      );
    }

    const analyses = sanitizedReviews.map((reviewText: string) =>
      analyzeReview({ reviewText, businessName }),
    );

    return NextResponse.json({ analyses });
  } catch (error) {
    console.error("[analyze] error", error);
    return NextResponse.json(
      { error: "Unable to analyze reviews right now." },
      { status: 500 },
    );
  }
}
