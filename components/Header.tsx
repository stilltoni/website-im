import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-10 py-6 border-b">

      <h2 className="text-2xl font-bold">
        Website im
      </h2>

      <nav className="flex gap-6">

        <Link href="/">
          Home
        </Link>

        <Link href="/about">
          About
        </Link>

      </nav>

    </header>
  );
}