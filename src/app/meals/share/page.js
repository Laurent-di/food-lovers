import Link from "next/link";

function MealsShare() {
  return (
    <main>
      <h1>Meals Share Page</h1>
      <p>This is the meals share page.</p>
      <p>
        <Link href="/meals/share">Go back to Share Meals Page</Link>
      </p>
      <p>
        <Link href="/">Go to Home</Link>
      </p>
    </main>
  );
}

export default MealsShare;
