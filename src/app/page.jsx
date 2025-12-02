"use client";
import { useEffect, useState } from "react";
import Card from "./components/Card";
import Header from "./components/Header";

export default function Reservations() {
  const [data, setData] = useState([]);

  const fetchApi = async () => {
    const url = "https://68fe13a67c700772bb12b92b.mockapi.io/api/rooms";
    const req = await fetch(url);
    const json = await req.json();
    setData(json);
  };

  useEffect(() => {
    const loadFetch = async () => {
      fetchApi();
    };
    loadFetch();
  }, []);

  async function fetchApiByType(type) {
    const url = `https://68fe13a67c700772bb12b92b.mockapi.io/api/rooms?roomType=${type}`;
    const req = await fetch(url);
    const json = await req.json();
    setData(json);
  }

  async function handleClick(typeRoom) {
    if (typeRoom === "standard") {
      const filterStandard = data.filter((el) => el.roomType === "Standard");
      setData(filterStandard);
    } else if (typeRoom === "suite") {
      await fetchApiByType("Suite");
    } else if (typeRoom === "masterSuite") {
      const filtermasterSuite = data.filter((el) => el.roomType === "Master Suite");
      setData(filtermasterSuite);
    } else if (typeRoom === "lowestPrice") {
      let lowestPrice = [...data];
      lowestPrice = lowestPrice.sort((a, b) => a.price - b.price);
      setData(lowestPrice);
    } else if (typeRoom === "allRooms") {
      await fetchApi();
    } else if (typeRoom === "biggestPrice") {
      let biggestPrice = [...data];
      biggestPrice = biggestPrice.sort((a, b) => b.price - a.price);
      setData(biggestPrice);
    }
  }

  return (
    <div>
      <Header />
      <main className="container grid grid-cols-[184px_1fr] gap-4">
        <div>
          <aside className="flex w-46 flex-col gap-1.5 p-3 border rounded-lg border-blue-950">
            <button onClick={() => handleClick("allRooms")} className="text-left cursor-pointer underline hover:text-gray-600">
              Show all rooms
            </button>
            <button onClick={() => handleClick("standard")} className="text-left cursor-pointer underline hover:text-gray-600">
              Standard Room
            </button>
            <button onClick={() => handleClick("suite")} className="text-left cursor-pointer underline hover:text-gray-600">
              Suite
            </button>
            <button onClick={() => handleClick("masterSuite")} className="text-left cursor-pointer underline hover:text-gray-600">
              Master Suite
            </button>
            <button onClick={() => handleClick("lowestPrice")} className="text-left cursor-pointer underline hover:text-gray-600">
              Lowest price
            </button>
            <button onClick={() => handleClick("biggestPrice")} className="text-left cursor-pointer underline hover:text-gray-600">
              Biggest price
            </button>
          </aside>
          <div className=" w-46 border rounded-lg border-blue-950 mt-4">
            <button className="cursor-pointer p-3 hover:text-gray-600">Config. Reservations</button>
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
            {data.map((element, index) => (
              <div key={index}>
                <Card
                  roomType={element.roomType}
                  status={element.status}
                  thumb={element.thumb}
                  roomNumber={element.roomNumber}
                  price={element.price}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
