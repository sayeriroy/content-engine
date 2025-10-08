export default async function handler(req, res) {
  try {
    const { topic, keywords, length } = await req.json();

    const prompt = `
You are an expert plumber and blog writer for "John Owens Services" in Sonoma & Marin County.
Write a ${length} blog post on "${topic}".
Include keywords: ${keywords}.
Use Markdown format, human tone, educational, and conversion-driven CTAs.
`;

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await groqRes.json();
    res.status(200).json({ blog: data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
