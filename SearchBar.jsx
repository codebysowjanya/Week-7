import { Search } from "lucide-react";

function SearchBar({ onOpenModal, search, setSearch }) {
  return (
    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
      <div className="flex items-center bg-slate-800 rounded-xl px-4 py-3 flex-1">
        <Search className="text-gray-400 mr-2" size={20} />

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none text-white w-full"
        />
      </div>

      <button
        onClick={onOpenModal}
        className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-xl font-semibold"
      >
        + Create User
      </button>
    </div>
  );
}

export default SearchBar;