import { useState } from "react";
import { generateLyrics } from "./api/google";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("rap marocain");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const data = await generateLyrics(prompt, style);
    setResult(JSON.stringify(data, null, 2));
    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Darija Lyrics Agent</h1>
      <textarea
        placeholder="Ecris ton idée..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={4}
        style={{ width: "100%" }}
      />
      <input
        value={style}
        onChange={(e) => setStyle(e.target.value)}
        placeholder="Style"
        style={{ width: "100%", marginTop: 10 }}
      />
      <button onClick={handleGenerate} disabled={loading} style={{ marginTop: 10 }}>
        {loading ? "Génération..." : "Générer"}
      </button>
      <pre style={{ marginTop: 20, whiteSpace: "pre-wrap" }}>{result}</pre>
    </div>
  );
}
