"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex p-2.5 items-center justify-between">
      <Link href="/">
        <h1 className="text-4xl">
          Hotel<span className="text-blue-500">ink</span>
        </h1>
      </Link>
      <ul className="flex gap-4">
        <li className="bg-blue-500 rounded-md py-2 px-4 hover:bg-blue-400 transition duration-300">
          <Link href="./employers">Employers</Link>
        </li>
        <li className="bg-blue-500 rounded-md py-2 px-4 hover:bg-blue-400 transition duration-300">
          <Link href="./employers">Reservation</Link>
        </li>
      </ul>
    </header>
  );
}
