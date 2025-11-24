"use client";
import Link from "next/link";

export default function page() {
  return (
    <>
      <div>
        <header className="p-2.5">
          <Link href="/">
            <h1 className="text-4xl">
              Hotel<span className="text-blue-500">ink</span>
            </h1>
          </Link>
        </header>
        <main className="grid place-items-center">
          <div className="flex flex-col gap-1.5 mt-40">
            <input
              className="placeholder-gray-600 border-2 border-blue-500 p-1.5 rounded-md w-90"
              type="text"
              placeholder="Username"
            />
            <input
              className="placeholder-gray-600 border-2 border-blue-500 p-1.5 rounded-md w-90"
              type="password"
              placeholder="Password"
            />
            <button className="bg-blue-500 rounded-md w-90 py-2 cursor-pointer hover:bg-blue-400 transition duration-300">
              Login
            </button>
          </div>
        </main>
      </div>
    </>
  );
}
