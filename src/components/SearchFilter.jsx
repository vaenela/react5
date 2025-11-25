import React from 'react'

export default function SearchFilter({ search, setSearch, statusFilter, setStatusFilter, resultsCount }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg"/>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border rounded-lg">
          <option value="all">All</option>
          <option value="success">Success</option>
          <option value="failed">Failed</option>
          <option value="upcoming">Upcoming</option>
        </select>

        <div className="text-gray-600">
          Found: {resultsCount}
        </div>
      </div>
    </div>
  )
}
