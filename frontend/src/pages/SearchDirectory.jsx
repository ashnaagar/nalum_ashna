import React, { useState } from "react";

const SearchDirectory = () => {
  const [filters, setFilters] = useState({
    name: "",
    branch: "",
    year: "",
    company: "",
    position: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    console.log("Searching with:", filters);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-4xl w-full">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-8">
          Alumni Search Directory
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Search by name..."
            value={filters.name}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="branch"
            value={filters.branch}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Branches</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
          </select>
          <select
            name="year"
            value={filters.year}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Years</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
          <input
            type="text"
            name="company"
            placeholder="Filter by company..."
            value={filters.company}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 justify-center mb-6">
          <input
            type="text"
            name="position"
            placeholder="Filter by position..."
            value={filters.position}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white font-semibold px-8 py-2 rounded-lg shadow hover:bg-blue-700 transition-all"
          >
            Search
          </button>
        </div>

        <div className="text-center text-gray-500 italic">
          No results found. Try refining your filters.
        </div>
      </div>
    </div>
  );
};

export default SearchDirectory;
