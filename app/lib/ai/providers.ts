import {
  getGeminiApiKey,
  getGeminiEmbeddingDimensions,
  getGeminiEmbeddingModel,
  getGroqApiKey,
  getGroqBaseUrl,
  getGroqLlmModel,
} from "@/lib/env";

type ChatRole = "system" | "user" | "assistant";

type ChatMessage = {
  role: ChatRole;
  content: string;
};

type GeminiEmbedResponse = {
  embedding?: {
    values?: number[];
  };
  embeddings?: Array<{
    values?: number[];
  }>;
};

type GroqChatResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

function assertOk(response: Response, provider: string) {
  if (!response.ok) {
    throw new Error(`${provider} request failed with ${response.status} ${response.statusText}.`);
  }
}

export async function embedTextWithGemini(text: string): Promise<number[]> {
  const model = getGeminiEmbeddingModel();
  const dimensions = getGeminiEmbeddingDimensions();
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": getGeminiApiKey(),
      },
      body: JSON.stringify({
        content: {
          parts: [{ text }],
        },
        output_dimensionality: dimensions,
      }),
    },
  );

  assertOk(response, "Gemini embedding");

  const data = (await response.json()) as GeminiEmbedResponse;
  const embedding = data.embedding?.values ?? data.embeddings?.[0]?.values;

  if (!embedding?.length) {
    throw new Error("Gemini embedding response did not include values.");
  }

  if (embedding.length !== dimensions) {
    throw new Error(`Gemini returned ${embedding.length} dimensions; expected ${dimensions}.`);
  }

  return embedding;
}

export async function generateTextWithGroq(messages: ChatMessage[]): Promise<string> {
  const baseUrl = getGroqBaseUrl().replace(/\/$/, "");
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getGroqApiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getGroqLlmModel(),
      messages,
      temperature: 0.3,
    }),
  });

  assertOk(response, "Groq LLM");

  const data = (await response.json()) as GroqChatResponse;
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("Groq response did not include message content.");
  }

  return content;
}
