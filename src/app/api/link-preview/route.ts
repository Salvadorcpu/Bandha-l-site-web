import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ success: 0 }, { status: 401 });
  }

  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return NextResponse.json({ success: 0 });
  }

  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    const html = await res.text();

    const getMeta = (prop: string) => {
      const match =
        html.match(new RegExp(`<meta[^>]+property=["']${prop}["'][^>]+content=["']([^"']+)["']`, "i")) ||
        html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${prop}["']`, "i"));
      return match?.[1];
    };

    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    const title = getMeta("og:title") || titleMatch?.[1] || url;
    const description = getMeta("og:description") || "";
    const image = getMeta("og:image") || "";

    return NextResponse.json({
      success: 1,
      meta: {
        title,
        description,
        image: { url: image },
      },
    });
  } catch {
    return NextResponse.json({ success: 0 });
  }
}
