import ScrollButton from "../../components/ScrollButton";
import Link from "next/link";

interface Props {
   params : Promise<{id: string}>;
}
const PostPage = async ({ params }: Props) => {
  const {id} = await params
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  if (!res.ok) {
    throw new Error("Erreur de chargement");
  }

  const post = await res.json();

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-500">{post.title}</h1>
      <p className="text-gray-600">{post.body}</p>
      <p className="text-sm text-gray-600">User ID : {post.userId}</p>
      <Link href="/posts" className="text-blue-500">
        ← Retour aux posts
      </Link>
      <ScrollButton />
    </div>
  );
};

export default PostPage;