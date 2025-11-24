/* eslint-disable @next/next/no-img-element */
export default function Card({ roomType, status, thumb, roomNumber, price }) {
  return (
    <div>
      <button className="flex flex-col rounded-xl border shadow p-3 hover:shadow-lg transition w-full cursor-pointer">
        <div className="flex flex-col mt-3 text-left">
          <img src={thumb} alt="Room image" />
          <h2>{roomNumber}</h2>
          <span>{status ? "Avaliable" : "Busy"}</span>
          <p>{roomType}</p>
          <span>{price}</span>
        </div>
      </button>
    </div>
  );
}
