export default async function handler(req, res) {
  const { message, context } = req.body;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.GEMINI_API_KEY,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `
You are a strict educational AI.

ONLY answer using the content below.
If the answer is not in the content, say:
"I don't know based on the provided material."

CONTENT:
${context}

QUESTION:
${message}
`
              }
            ]
          }
        ]
      }),
    }
  );

  const data = await response.json();

  const reply =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "No response from AI";

  res.status(200).json({ reply });
}