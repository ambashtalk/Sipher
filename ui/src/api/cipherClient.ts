import { CipherRequest, CipherResponse } from "../types/cipher";

const BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:5000") + "/api/v1";

export async function runCipher(
  cipher: string,
  payload: CipherRequest
): Promise<CipherResponse> {
  const response = await fetch(`${BASE_URL}/${cipher}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || "An error occurred while running the cipher");
  }

  return response.json();
}
