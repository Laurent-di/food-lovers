import styles from "./page.module.css";
import Link from "next/link";
// import Header from "@/components/header";

export default function Home() {
  return (
    <div>
      <main>
        <h1>Food lovers</h1>

        <p>
          <Link href="/meals">Meals</Link>
        </p>
        <p>
          <Link href="/meals/share">Share Meals</Link>
        </p>
        <p>
          <Link href="/community">Community</Link>
        </p>
        <p>
          <Link href="/blog">Blog</Link>
        </p>
        <p>
          <Link href="/about">About us</Link>
        </p>
      </main>
    </div>
  );
}
