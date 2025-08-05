// src/components/TicketFilters.js
import React, { useState } from "react";

function TicketFilters({ onApplyFilters }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState(""); // e.g., '1' for To Do, etc.

  const handleApply = (e) => {
    e.preventDefault();
    onApplyFilters({
      search: searchTerm,
      status: status,
    });
  };

  return (
    <form
      onSubmit={handleApply}
      className="p-4 bg-white rounded-lg shadow mb-6 flex items-end space-x-4"
    >
      <div className="flex-grow">
        <label
          htmlFor="search"
          className="block text-sm font-medium text-gray-700"
        >
          Search
        </label>
        <input
          type="text"
          id="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="Search by title or description..."
        />
      </div>
      <div>
        <label
          htmlFor="status"
          className="block text-sm font-medium text-gray-700"
        >
          Status
        </label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        >
          <option value="">All</option>
          <option value="1">To Do</option>
          <option value="2">In Progress</option>
          <option value="3">Done</option>
        </select>
      </div>
      <button
        type="submit"
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
      >
        Apply
      </button>
    </form>
  );
}

export default TicketFilters;
