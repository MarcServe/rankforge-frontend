"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Loader2, Search, FileText, BarChart, ExternalLink } from "lucide-react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [wordCount, setWordCount] = useState(1500);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      // In a real scenario, this URL would be an environment variable
      const response = await fetch("http://127.0.0.1:8000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          word_count: wordCount,
          language: "en",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate article. Check backend connection.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart className="w-6 h-6 text-indigo-600" />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              RankForge
            </span>
          </div>
          <a
            href="http://127.0.0.1:8000/docs"
            target="_blank"
            className="text-sm text-gray-500 hover:text-indigo-600 flex items-center gap-1"
          >
            API Docs <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Input Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Search className="w-5 h-5 text-gray-400" />
              Start New Research
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Topic or Keyword
                </label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Best consulting firms for remote teams"
                  className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Word Count
                </label>
                <input
                  type="number"
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  min={500}
                  max={5000}
                  className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Article"
                )}
              </button>
            </form>
            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="border-b border-gray-100 pb-6 mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {result.article.title}
                  </h1>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />{" "}
                      {result.input.word_count} words target
                    </span>
                    <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs font-medium">
                      SEO Optimized
                    </span>
                  </div>
                </div>
                <article className="prose prose-indigo max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-p:text-gray-600 prose-p:leading-relaxed">
                  <ReactMarkdown>{result.article.body_markdown}</ReactMarkdown>
                </article>
              </div>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              {/* SEO Score Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-indigo-600" />
                  SEO Analysis
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Content Score</span>
                      <span className="font-medium">
                        {(result.validation.content_score * 100).toFixed(0)}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{
                          width: `${result.validation.content_score * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          result.validation.primary_keyword_in_title
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      ></div>
                      <span className="text-gray-600">Keyword in Title</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          result.validation.header_structure_ok
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      ></div>
                      <span className="text-gray-600">Header Structure</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metadata Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Metadata Preview
                </h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="block text-xs font-medium text-gray-500 uppercase mb-1">
                      Title Tag
                    </span>
                    <p className="text-blue-600 hover:underline cursor-pointer truncate">
                      {result.article.seo.meta_title}
                    </p>
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-gray-500 uppercase mb-1">
                      Meta Description
                    </span>
                    <p className="text-gray-600 line-clamp-3">
                      {result.article.seo.meta_description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Keywords Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Target Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium border border-indigo-100">
                    {result.serp_analysis.primary_keyword}
                  </span>
                  {result.serp_analysis.secondary_keywords.map(
                    (kw: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs font-medium border border-gray-200"
                      >
                        {kw}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
