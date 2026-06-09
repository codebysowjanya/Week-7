function StatsCard({ title, value }) {
  return (
    <div className="bg-slate-800 p-5 rounded-2xl shadow-lg">
      <p className="text-gray-400">{title}</p>

      <h2 className="text-3xl text-white font-bold mt-2">
        {value}
      </h2>
    </div>
  );
}

export default StatsCard;