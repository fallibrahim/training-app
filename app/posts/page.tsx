import Link from "next/link";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const PostsPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  // 🔥 filtre AVANT map
  const filteredPosts = posts.slice(0, 10);

  return (
    <div>
      <h1 className="text-3xl font-bold">Posts</h1>

      <ul>
        {filteredPosts.map(post => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`} className="text-blue-500">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostsPage;