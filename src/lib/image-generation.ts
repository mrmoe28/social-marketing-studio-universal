// Image generation utilities using Pollinations AI (free) and Google Imagen 3 (optional)

const POLLINATIONS_BASE_URL = "https://image.pollinations.ai/prompt";

// Available Pollinations models
export const POLLINATIONS_MODELS = {
  flux: "High quality (default)",
  "flux-realism": "Photorealistic images - BEST for marketing",
  "flux-anime": "Anime/illustration style",
  "flux-3d": "3D rendered look",
  turbo: "Faster generation",
} as const;

// Platform-specific image dimensions
const PLATFORM_DIMENSIONS = {
  instagram: { width: 1080, height: 1080 },
  facebook: { width: 1200, height: 630 },
  twitter: { width: 1200, height: 675 },
  linkedin: { width: 1200, height: 627 },
  tiktok: { width: 1080, height: 1920 },
  youtube: { width: 1280, height: 720 },
};

// Marketing psychology image enhancements
const IMAGE_PSYCHOLOGY_ENHANCEMENTS = [
  "Rule of thirds composition",
  "High contrast focal point",
  "Emotional color psychology",
  "Clean negative space",
  "Professional lighting",
  "Eye-catching visual hierarchy",
];

export interface GenerateImageOptions {
  prompt: string;
  model?: keyof typeof POLLINATIONS_MODELS;
  platform?: keyof typeof PLATFORM_DIMENSIONS;
  useMarketingEnhancement?: boolean;
  width?: number;
  height?: number;
}

export async function generateImage(options: GenerateImageOptions): Promise<string> {
  const {
    prompt,
    model = "flux-realism",
    platform = "instagram",
    useMarketingEnhancement = true,
    width,
    height,
  } = options;

  const dimensions = PLATFORM_DIMENSIONS[platform] || { width: 1024, height: 1024 };
  const finalWidth = width || dimensions.width;
  const finalHeight = height || dimensions.height;

  // Enhance prompt with marketing psychology
  let enhancedPrompt = prompt;
  if (useMarketingEnhancement) {
    const enhancements = IMAGE_PSYCHOLOGY_ENHANCEMENTS.slice(0, 3).join(", ");
    enhancedPrompt = `${prompt}, ${enhancements}, professional marketing image, high quality, 4k`;
  }

  // Build Pollinations URL
  const encodedPrompt = encodeURIComponent(enhancedPrompt);
  const url = `${POLLINATIONS_BASE_URL}/${encodedPrompt}?width=${finalWidth}&height=${finalHeight}&model=${model}&nologo=true`;

  try {
    // Fetch the image
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to generate image: ${response.statusText}`);
    }

    // Convert to base64
    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    return `data:image/png;base64,${base64}`;
  } catch (error) {
    console.error("Image generation error:", error);
    throw new Error(`Failed to generate image: ${error}`);
  }
}

// Generate image URL without fetching (for preview)
export function getImagePreviewUrl(options: GenerateImageOptions): string {
  const { prompt, model = "flux-realism", platform = "instagram", useMarketingEnhancement = true } = options;

  const dimensions = PLATFORM_DIMENSIONS[platform] || { width: 1024, height: 1024 };

  let enhancedPrompt = prompt;
  if (useMarketingEnhancement) {
    const enhancements = IMAGE_PSYCHOLOGY_ENHANCEMENTS.slice(0, 3).join(", ");
    enhancedPrompt = `${prompt}, ${enhancements}, professional marketing image, high quality`;
  }

  const encodedPrompt = encodeURIComponent(enhancedPrompt);
  return `${POLLINATIONS_BASE_URL}/${encodedPrompt}?width=${dimensions.width}&height=${dimensions.height}&model=${model}&nologo=true`;
}

// Stock photo search utilities
export async function searchUnsplash(
  query: string,
  perPage: number = 20
): Promise<Array<{ url: string; photographer: string; downloadUrl: string }>> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    console.warn("Unsplash API key not configured");
    return [];
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results.map((photo: {
      urls: { regular: string; full: string };
      user: { name: string };
      links: { download: string };
    }) => ({
      url: photo.urls.regular,
      photographer: photo.user.name,
      downloadUrl: photo.links.download,
    }));
  } catch (error) {
    console.error("Unsplash search error:", error);
    return [];
  }
}

export async function searchPexels(
  query: string,
  perPage: number = 20
): Promise<Array<{ url: string; photographer: string; downloadUrl: string }>> {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) {
    console.warn("Pexels API key not configured");
    return [];
  }

  try {
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${perPage}`,
      {
        headers: {
          Authorization: apiKey,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Pexels API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.photos.map((photo: {
      src: { large: string; original: string };
      photographer: string;
    }) => ({
      url: photo.src.large,
      photographer: photo.photographer,
      downloadUrl: photo.src.original,
    }));
  } catch (error) {
    console.error("Pexels search error:", error);
    return [];
  }
}

export { PLATFORM_DIMENSIONS };

