/* eslint-disable @typescript-eslint/no-explicit-any */
const News = async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    { cache: "no-store" }
  );

  const news = await res.json();

  return (
    <div>
      <h1>Actualités</h1>

      {news.slice(0, 5).map((article: any) => (
        <div key={article.id} className="mb-4 p-4 border">
          <h2>{article.title}</h2>
          <p>{article.body}</p>
        </div>
      ))}
    </div>
  );
};

export default News;