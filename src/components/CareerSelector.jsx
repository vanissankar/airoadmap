import React, { useState } from 'react';
import { CAREER_DOMAINS } from '../data/careers';

export const CareerSelector = ({ onSelect }) => {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDomains = Object.entries(CAREER_DOMAINS).filter(([_, domain]) =>
    domain.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedDomainData = selectedDomain ? CAREER_DOMAINS[selectedDomain] : null;
  const filteredCareers = selectedDomainData?.careers.filter(career =>
    career.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-3 text-gray-900 dark:text-white">
          Search or Select a Career Domain
        </label>
        <input
          type="text"
          placeholder="Search careers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {!selectedDomain ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredDomains.map(([key, domain]) => (
            <button
              key={key}
              onClick={() => setSelectedDomain(key)}
              className="p-4 text-left rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-500 dark:hover:border-blue-400"
            >
              <span className="text-2xl mr-2">{domain.icon}</span>
              <span className="font-semibold text-gray-900 dark:text-white">{domain.name}</span>
              <span className="block text-xs text-gray-600 dark:text-gray-400 mt-1">
                {domain.careers.length} careers
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div>
          <button
            onClick={() => {
              setSelectedDomain(null);
              setSearchTerm('');
            }}
            className="mb-4 px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors"
          >
            ← Back to Domains
          </button>

          <div>
            <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
              {selectedDomainData?.name}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {filteredCareers.map(career => (
                <button
                  key={career.id}
                  onClick={() => onSelect(career.id, career.name, selectedDomain)}
                  className="p-3 text-left rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors border-l-4 border-transparent hover:border-green-500"
                >
                  <span className="font-semibold text-gray-900 dark:text-white">{career.name}</span>
                  <span className="block text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {career.skills.slice(0, 3).join(' • ')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
