import Image from "next/image";
import Link from "next/link";

const api_key = process.env.TMDB_API_KEY;
interface Props {
  params: Promise<{ id: string }>;
}
export default async function MovieDetails({ params }: Props) {
  const p = await params;
  console.log(typeof p.id);
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${p.id}?api_key=${api_key}`,
  );
  const data = await response.json();
  console.log(data);

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition"
        >
          ← Back to Movies
        </Link>

        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-shrink-0">
            <Image
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              width={300}
              height={450}
              alt={data.title}
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div className="flex flex-col justify-center gap-4">
            <h1 className="text-4xl font-bold">{data.title}</h1>

            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                {data.release_date.split("-")[0]}
              </span>
              <span>⭐ {data.vote_average.toFixed(1)} / 10</span>
            </div>

            <hr className="border-t border-gray-700" />
            <p className="text-gray-300 leading-relaxed">{data.overview}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
