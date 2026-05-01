import { Suspense } from "react";
import Posts from "../posts/page"

const BlogPage = () => {
  return (
    <div>
      <h1>Blog</h1>

      <Suspense fallback={<p className="animate-pulse">Loading posts...</p>}>
        <Posts />
      </Suspense>
    </div>
  );
};

export default BlogPage;