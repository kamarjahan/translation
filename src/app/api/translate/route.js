import { NextResponse } from 'next/server';

export async function POST(request) {
  const { q, source, target } = await request.json();

  try {
    // MyMemory API URL (No key needed)
    // Structure: https://api.mymemory.translated.net/get?q=TEXT&langpair=FROM|TO
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${source}|${target}`;

    const response = await fetch(url);
    const data = await response.json();

    // MyMemory returns data in this format:
    // { responseData: { translatedText: "..." }, responseStatus: 200 }
    
    if (data.responseStatus === 200) {
      return NextResponse.json({ 
        translatedText: data.responseData.translatedText 
      });
    } else {
      // Sometimes it gives a 403 if you spam it too fast
      return NextResponse.json(
        { error: "Limit reached or invalid language. Try again." }, 
        { status: 403 }
      );
    }

  } catch (error) {
    console.error("Translation Error:", error);
    return NextResponse.json(
      { error: "Connection failed." },
      { status: 500 }
    );
  }
}