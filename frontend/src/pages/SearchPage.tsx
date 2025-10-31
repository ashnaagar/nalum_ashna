import { useState } from "react";
import { searchProfiles } from "../api/SearchApi";

const branches = ["CSE", "COE", "IT", "BT", "MPA", "ECE", "ICE", "MP"];
const years = Array.from({ length: 10 }, (_, i) => 2025 - i);

const SearchDirectory = () => {
  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState("");
  const [batch, setBatch] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const filters: any = {
        q: query || undefined,
        branch: branch || undefined,
        batch: batch || undefined,
        limit: 15,
      };

      const data = await searchProfiles(filters);
      setResults(data.profiles || []);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-6xl">
        <h1 className="text-3xl font-semibold text-center mb-6 text-gray-800">
          🎓 Alumni Search Directory
        </h1>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Branches</option>
            {branches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          <button
            onClick={handleSearch}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center text-gray-500 mt-6">Loading results...</div>
        ) : results.length > 0 ? (
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
            {results.map((profile) => (
              <div
                key={profile._id}
                className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-md transition"
              >
                <h2 className="text-xl font-semibold text-gray-800">
                  {profile.user?.name || "Unknown"}
                </h2>
                <p className="text-sm text-gray-600">
                  📧 {profile.user?.email}
                </p>
                <p className="mt-2 text-sm text-gray-700">
                  🏫 {profile.campus} | {profile.branch?.toUpperCase()}
                </p>
                <p className="text-sm text-gray-600">🎓 Batch: {profile.batch}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 mt-6">
            No results found. Try refining your filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchDirectory;
