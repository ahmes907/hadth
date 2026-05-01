
const API_BASE = "https://hadithapi.com/api"; // Example public API or use the Dorar one if available.
// Note: Dorar API usually needs a proxy or self-hosted instance.
// I will implement a service that can fetch explanations.

export interface DorarHadith {
  hadith: string;
  rawi: string;
  mohdith: string;
  book: string;
  grade: string;
  hadithId: string;
  sharhMetadata?: {
    id: string;
    isContainSharh: boolean;
    sharh?: string;
  };
}

export async function searchHadithWithSharh(query: string): Promise<DorarHadith[]> {
  try {
    // Using a known public proxy for Dorar Hadith API
    const response = await fetch(`https://dorar-hadith-api.vercel.app/v1/site/hadith/search?value=${encodeURIComponent(query)}`);
    if (!response.ok) return [];
    const json = await response.json();
    return json.data || [];
  } catch (error) {
    console.error("Hadith Search Error:", error);
    return [];
  }
}

export async function getHadithSharh(hadithId: string): Promise<string | null> {
  try {
    const response = await fetch(`https://dorar-hadith-api.vercel.app/v1/site/sharh/${hadithId}`);
    if (!response.ok) return null;
    const json = await response.json();
    return json.data?.sharhMetadata?.sharh || null;
  } catch (error) {
    console.error("Sharh Fetch Error:", error);
    return null;
  }
}
