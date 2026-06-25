import { NextResponse } from "next/server";


export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query");
    const year = searchParams.get("year");
    const sort = searchParams.get("sort");
    const type = searchParams.get("type");

    // if (!query) {
    //   return NextResponse.json(
    //     { error: "Invalid or missing 'query' parameter." },
    //     { status: 400 }
    //   );
    // }

    const apiKey = process.env.TMDB_API_KEY;


    let url = ""
    if (type === "top_rated") {
    url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`;
    } else if (sort) {
    url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_text_query=${encodeURIComponent(query!)}&sort_by=${sort}${year ? `&year=${year}` : ""}`;
    } else {
    if (!query) {
        return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }
    url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}${year ? `&year=${year}` : ""}`;
    }
   
    const response = await fetch(url);

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch from TMDB." },
        { status: response.status }
      );
    }

    const data = await response.json();

    console.log(data)

    return NextResponse.json({ results: data.results });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error during movie search." },
      { status: 500 }
    );
  }

}


