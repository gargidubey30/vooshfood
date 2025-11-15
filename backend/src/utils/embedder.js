import dotenv from "dotenv";
dotenv.config();
import axios from "axios";

export async function embedText(text) {
  try {
    const response = await axios.post(
      "https://api.jina.ai/v1/embeddings",
      {
        model: "jina-embeddings-v3",
        input: text,
        task: "text-matching",
        dimensions: 1024
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.JINA_API_KEY}`,
        },
      }
    );

    return response.data.data[0].embedding; // vector of size 1024
  } catch (err) {
    console.error("Embedding error:", err.response?.data || err.message);
    return new Array(1024).fill(0);
  }
}

export async function embedQuery(text) {
  return embedText(text);
}
