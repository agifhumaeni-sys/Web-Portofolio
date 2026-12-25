export function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "").split("/")[0] || null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1]?.split("/")[0] || null;
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1]?.split("/")[0] || null;
      }
      return parsed.searchParams.get("v");
    }
    return null;
  } catch {
    return null;
  }
}

export function formatIsoDuration(isoDuration: string): string {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "";

  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);

  const pad = (n: number) => String(n).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

export async function getYouTubeDurations(
  urls: string[],
): Promise<Record<string, string>> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return {};

  const ids = Array.from(
    new Set(
      urls.map(extractYouTubeId).filter((id): id is string => Boolean(id)),
    ),
  );

  if (ids.length === 0) return {};

  const endpoint = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${ids.join(
    ",",
  )}&key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    next: { revalidate: 86400 }, // cache 24 jam
  });

  if (!res.ok) return {};

  const data = (await res.json()) as {
    items?: Array<{
      id?: string;
      contentDetails?: { duration?: string };
    }>;
  };

  const mapById: Record<string, string> = {};
  for (const item of data.items ?? []) {
    if (item.id && item.contentDetails?.duration) {
      mapById[item.id] = formatIsoDuration(item.contentDetails.duration);
    }
  }

  const result: Record<string, string> = {};
  for (const url of urls) {
    const id = extractYouTubeId(url);
    if (id && mapById[id]) {
      result[url] = mapById[id];
    }
  }

  return result;
}
