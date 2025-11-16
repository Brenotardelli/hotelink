"use client";
import Card from "../components/Card";
import Header from "../components/Header";

export default function Reservations() {
  return (
    <div>
      <Header />
      <main className="container grid grid-cols-[184px_1fr] gap-4">
        <div>
          <aside className="flex w-46 flex-col gap-1.5 p-3 border rounded-lg border-blue-950">
            <button className="text-left cursor-pointer underline hover:text-gray-600">
              Show all rooms
            </button>
            <button className="text-left cursor-pointer underline hover:text-gray-600">
              Standard Room
            </button>
            <button className="text-left cursor-pointer underline hover:text-gray-600">
              Suite
            </button>
            <button className="text-left cursor-pointer underline hover:text-gray-600">
              Master Suite
            </button>
            <button className="text-left cursor-pointer underline hover:text-gray-600">
              Lowest price
            </button>
            <button className="text-left cursor-pointer underline hover:text-gray-600">
              Biggest price
            </button>
          </aside>
          <div className=" w-46 border rounded-lg border-blue-950 mt-4">
            <button className="cursor-pointer p-3 hover:text-gray-600">
              Config. Reservations
            </button>
          </div>
        </div>
        <div className="p-3 border rounded-lg border-blue-950">
          <div className="flex items-center justify-between mb-2">
            <span>Avaliable Rooms: </span>
            <input
              className="placeholder-gray-600 border-2 border-blue-500 p-1.5 rounded-md w-90"
              type="text"
              name="SearchRoom"
              id="SearchRoom"
              placeholder="Search room"
            />
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
          </div>
        </div>
      </main>
    </div>
  );
}
