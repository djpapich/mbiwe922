export async function generateLyrics(prompt, style) {
  const res = await fetch("/api/generateLyrics", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt, style })
  });

  if (!res.ok) throw new Error("Erreur API");

  return res.json();
}
