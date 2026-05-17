import express from "express";
import OpenAI from "openai";

const router = express.Router();

const apiKey = process.env.OPENAI_API_KEY || process.env.OPENAI_ADMIN_KEY;
if (!apiKey) {
  throw new Error(
    "OpenAI API key is missing. Set OPENAI_API_KEY or OPENAI_ADMIN_KEY in your environment."
  );
}

const client = new OpenAI({
  apiKey,
});

router.post("/", async (req, res) => {
  try {
    const { message, layout } = req.body;

    const prompt = `
You are a layout transformation AI.

User instruction:
${message}

Current Layout JSON:
${JSON.stringify(layout)}

Return ONLY valid JSON:
{
  "explanation": "short message",
  "updatedLayout": {}
}
`;

    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: prompt,
        },
      ],
    });

    const text = response.choices[0].message.content;

    const parsed = JSON.parse(text);

    res.json(parsed);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      explanation: "Something went wrong",
    });
  }
});

export default router;