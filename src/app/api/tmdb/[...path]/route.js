// Proxies GET requests to TMDB so the API token stays on the server.
// Example: /api/tmdb/movie/popular?page=2 -> https://api.themoviedb.org/3/movie/popular?page=2
export async function GET(request, ctx) {
  const { path } = await ctx.params;
  const { search } = new URL(request.url);

  const res = await fetch(
    `https://api.themoviedb.org/3/${path.map(encodeURIComponent).join("/")}${search}`,
    {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
      },
    },
  );

  const data = await res.json();
  return Response.json(data, { status: res.status });
}
