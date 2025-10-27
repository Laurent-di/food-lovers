import { use } from "react";

const BlogPostPage = ({ params }) => {
  const { slug } = use(params);
  return (
    <main>
      <h1>{slug} Title</h1>
      <article>
        <p>This is the content of the {slug}.</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </article>
    </main>
  );
};

export default BlogPostPage;
