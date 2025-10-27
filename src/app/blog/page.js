import Link from "next/link";

const BlogPage = () => {
  return (
    <main>
      <h1>Blog Page</h1>
      <p>Welcome to the blog page!</p>
      <p>
        <Link href="/blog/post-1">Go to Post-1</Link>
      </p>
      <p>
        <Link href="/blog/post-2">Go to Post-2</Link>
      </p>
      <p>
        <Link href="/">Go back to Home</Link>
      </p>
    </main>
  );
};

export default BlogPage;
