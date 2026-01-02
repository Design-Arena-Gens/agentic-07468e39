"use client";

import { useMemo, useState } from "react";

interface ReviewAnalysis {
  reviewText: string;
  sentimentScore: number;
  sentimentLabel: "positive" | "negative" | "neutral";
  keywords: string[];
  reply: string;
}

export default function Home() {
  const [businessName, setBusinessName] = useState("Skyline Coffee Roasters");
  const [rawReviews, setRawReviews] = useState(
    `Absolutely love the vibe here! The latte art is stunning and the baristas remember my order every time.\n\nThe cold brew tasted burnt and it took forever to get my drink. Really disappointed this visit.`,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ReviewAnalysis[]>([]);

  const reviewCount = useMemo(() => {
    return rawReviews
      .split(/\n{2,}/)
      .map((entry) => entry.trim())
      .filter(Boolean).length;
  }, [rawReviews]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const reviews = rawReviews
        .split(/\n{2,}/)
        .map((entry) => entry.trim())
        .filter(Boolean);

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ businessName, reviews }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? "Failed to analyze reviews.");
      }

      const data = await response.json();
      setResults(data.analyses);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (reply: string) => {
    try {
      await navigator.clipboard.writeText(reply);
    } catch (err) {
      console.error("Clipboard error", err);
    }
  };

  return (
    <main className="gradient-bg" style={{ paddingBottom: "64px" }}>
      <header
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "48px 20px 24px",
          textAlign: "center",
        }}
      >
        <span
          className="tag neutral"
          style={{ fontSize: "13px", marginBottom: "12px" }}
        >
          AI Reputation Assistant
        </span>
        <h1
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
            margin: "12px 0",
            lineHeight: 1.1,
          }}
        >
          Automate Google Review Replies with SEO-Optimized AI Responses
        </h1>
        <p
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            color: "#cbd5f5",
            lineHeight: 1.6,
          }}
        >
          Paste recent Google reviews and receive on-brand replies that blend
          sentiment awareness with SEO-ready keywords. Perfect for keeping your
          Local Pack presence fresh and aligned with customer voices.
        </p>
      </header>

      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "0 20px" }}>
        <div
          className="card"
          style={{ marginBottom: "32px", display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontWeight: 600, color: "#e2e8f0" }}>Business name</span>
              <input
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder="Enter the business, clinic, or location name"
                style={{
                  borderRadius: "12px",
                  border: "1px solid rgba(148, 163, 184, 0.3)",
                  padding: "14px",
                  background: "rgba(15, 23, 42, 0.6)",
                  color: "#f8fafc",
                  outline: "none",
                  fontSize: "16px",
                }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontWeight: 600, color: "#e2e8f0" }}>
                Google reviews (separate each review with an empty line)
              </span>
              <textarea
                value={rawReviews}
                onChange={(event) => setRawReviews(event.target.value)}
                rows={10}
                placeholder="Paste Google reviews here..."
                style={{
                  borderRadius: "12px",
                  border: "1px solid rgba(148, 163, 184, 0.3)",
                  padding: "16px",
                  background: "rgba(15, 23, 42, 0.6)",
                  color: "#f8fafc",
                  outline: "none",
                  fontSize: "15px",
                  lineHeight: 1.6,
                  resize: "vertical",
                }}
              />
              <span style={{ fontSize: "13px", color: "#94a3b8" }}>
                {reviewCount} review{reviewCount === 1 ? "" : "s"} detected
              </span>
            </label>

            {error && (
              <div
                style={{
                  borderRadius: "12px",
                  padding: "14px",
                  background: "rgba(248, 113, 113, 0.12)",
                  border: "1px solid rgba(248, 113, 113, 0.4)",
                  color: "#fecaca",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                alignSelf: "flex-start",
                borderRadius: "999px",
                background:
                  "linear-gradient(135deg, rgba(59,130,246,0.9), rgba(14,165,233,0.9))",
                border: "none",
                padding: "14px 26px",
                color: "#f8fafc",
                fontWeight: 600,
                fontSize: "16px",
                cursor: "pointer",
                boxShadow: "0 12px 30px -10px rgba(14, 165, 233, 0.8)",
              }}
            >
              {loading ? "Generating replies..." : "Generate AI replies"}
            </button>
          </form>
        </div>

        {results.length > 0 && (
          <div style={{ display: "grid", gap: "20px" }}>
            {results.map((result, index) => (
              <article key={`${result.reviewText}-${index}`} className="card">
                <header
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "12px",
                    marginBottom: "16px",
                  }}
                >
                  <span className={`tag ${result.sentimentLabel}`}>
                    {result.sentimentLabel} · score {result.sentimentScore}
                  </span>
                  <button
                    className="copy-button"
                    type="button"
                    onClick={() => handleCopy(result.reply)}
                  >
                    Copy reply
                  </button>
                </header>

                <section style={{ marginBottom: "18px" }}>
                  <h2 style={{ fontSize: "18px", margin: "0 0 10px" }}>Customer review</h2>
                  <p style={{ margin: 0, color: "#cbd5f5", lineHeight: 1.6 }}>
                    “{result.reviewText}”
                  </p>
                </section>

                <section style={{ marginBottom: "18px" }}>
                  <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>SEO keywords surfaced</h3>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {result.keywords.length > 0 ? (
                      result.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          style={{
                            background: "rgba(51, 65, 85, 0.6)",
                            padding: "6px 12px",
                            borderRadius: "999px",
                            fontSize: "13px",
                            color: "#e2e8f0",
                          }}
                        >
                          #{keyword}
                        </span>
                      ))
                    ) : (
                      <span style={{ color: "#94a3b8", fontSize: "14px" }}>
                        No standout keywords detected.
                      </span>
                    )}
                  </div>
                </section>

                <section>
                  <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>Suggested reply</h3>
                  <p style={{ margin: 0, color: "#f1f5f9", lineHeight: 1.7 }}>{result.reply}</p>
                </section>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
