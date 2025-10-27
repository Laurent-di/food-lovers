import Link from "next/link";

import { use } from "react";

const Meal = ({ params }) => {
  const { slug } = use(params);
  return (
    <main>
      <h1>{slug.toUpperCase()} Page</h1>
      <p>This is the meals share page.</p>
      <Link href="/meals">Go back to Meals Page</Link>
    </main>
  );
};

export default Meal;
