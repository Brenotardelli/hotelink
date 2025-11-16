export default function Card() {
  return (
    <div>
      <button className="flex flex-col rounded-xl border shadow p-3 hover:shadow-lg transition w-full cursor-pointer">
        <div className="bg-blue-500 rounded-lg h-32 flex items-center justify-center"></div>
        <div className="flex flex-col mt-3 text-left">
          <span className="font-semibold">Information here</span>
          <span className="text-sm">More info...</span>
        </div>
      </button>
    </div>
  );
}
