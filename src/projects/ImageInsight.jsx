import { useState } from "react";

export default function ImageInsight() {
  const [file, setFile] = useState(null);
  const [tone, setTone] = useState("professional");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    if (!file) {
      setErr("Please select an image.");
      return;
    }
    const form = new FormData();
    form.append("image", file);
    form.append("tone", tone);
    setLoading(true);
    try {
      const res = await fetch(import.meta.env.VITE_API_URL + "/api/caption", {
        method: "POST",
        body: form,
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section style={{ padding: "24px" }}>
      <h2>AI Product Image & SEO Copilot</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          style={{ marginLeft: "8px" }}
        >
          <option>professional</option>
          <option>casual</option>
          <option>playful</option>
          <option>technical</option>
        </select>
        <button disabled={loading} style={{ marginLeft: "8px" }}>
          Generate
        </button>
      </form>
      {loading && <p>Working...</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {result && (
        <div style={{ marginTop: "16px" }}>
          <p>
            <b>Caption:</b> {result.captionShort}
          </p>
          <p>
            <b>Alt-Text:</b> {result.altText}
          </p>
          <p>
            <b>SEO:</b> {result.seoDescription}
          </p>
        </div>
      )}
    </section>
  );
}
