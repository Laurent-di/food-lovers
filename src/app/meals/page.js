import Link from "next/link";

const MealsPage = () => {
  return (
    <main>
      <h1>Meals Page</h1>
      <p>Welcome to the meals page!</p>
      <Link href="/meals/share">Go to Meals Share Page</Link>

      <h2>Available Meals:</h2>
      <ul>
        <li>
          {" "}
          <Link href="/meals/spaghetti-bolognese">
            Go to Spaghetti Bolognese Meal
          </Link>
        </li>
        <li>
          <Link href="/meals/chicken-curry">Chicken Curry</Link>
        </li>
        <li>
          <Link href="/meals/vege-fry">Vegetable Stir Fry</Link>
        </li>
      </ul>
      <p>
        <Link href="/">Go back to Home</Link>
      </p>
    </main>
  );
};

export default MealsPage;
