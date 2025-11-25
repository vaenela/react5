import { useState } from "react";

export default function LaunchCard({ launch }) {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex items-start space-x-3">
        <img 
          src={launch.links.patch.small} 
          alt={launch.name}
          className="w-20 h-20"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{launch.name}</h3>
          <p className="text-sm text-gray-600">
            {launch.date_utc}
          </p>
          <span className={`inline-block mt-1 px-2 py-1 text-xs rounded ${
            launch.upcoming ? 'bg-blue-100 text-blue-800' :
            launch.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {launch.upcoming ? 'Upcoming' : launch.success ? 'Success' : 'Failed'}
          </span>

          {
            launch.details && (
            <div className="mt-2">
              <button 
                onClick={() => setShowDetails(!showDetails)}
                className="text-blue-600 text-sm hover:text-blue-800 transition-colors">
                {showDetails ? 'Hide details' : 'Show details'}
              </button>
              <div className={`transition-all duration-300 overflow-hidden ${
                showDetails ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-sm text-gray-600 mt-2">
                  {launch.details}
                </p>
              </div>
            </div>
            )
          }
          <div className="mt-2 text-xs text-gray-500">
            Flight №{launch.flight_number}
          </div>
        </div>
      </div>
    </div>
  );
}