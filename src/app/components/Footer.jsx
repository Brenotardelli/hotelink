"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <Link href="/">
        <h1 className="text-4xl">
          Hotel<span className="text-blue-500">ink</span>
        </h1>
      </Link>
    </footer>
  );
}
