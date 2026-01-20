import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X, SlidersHorizontal, Check } from 'lucide-react';
import { Theme, FilterOptions } from '../types';

interface SearchBarProps {
  theme: Theme;
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  categories: string[];
}

const SearchBar: React.FC<SearchBarProps> = ({ theme, filters, onFiltersChange, categories }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [tempFilters, setTempFilters] = useState<FilterOptions>(filters);

  // Sync tempFilters with actual filters when they change externally
  useEffect(() => {
    setTempFilters(filters);
  }, [filters]);

  return (
    <div className="mb-6">
      {/* Search Input */}
      <div className="relative mb-4">
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        }`} size={20} />
        <input
          type="text"
          value={filters.searchQuery}
          onChange={(e) => onFiltersChange({ ...filters, searchQuery: e.target.value })}
          placeholder="Search tasks..."
          className={`w-full pl-12 pr-12 py-3 rounded-xl outline-none transition-all ${
            theme === 'dark'
              ? 'bg-dark-cardHover border border-accent-teal/20 text-white placeholder-gray-500 focus:border-accent-teal'
              : 'bg-white border border-gray-200 text-gray-900 focus:border-teal-500'
          }`}
        />
        {filters.searchQuery && (
          <button
            onClick={() => onFiltersChange({ ...filters, searchQuery: '' })}
            className={`absolute right-4 top-1/2 -translate-y-1/2 ${
              theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
          theme === 'dark'
            ? 'bg-dark-cardHover hover:bg-accent-teal/20 text-accent-teal'
            : 'bg-gray-100 hover:bg-teal-100 text-teal-600'
        }`}
      >
        <SlidersHorizontal size={18} />
        <span className="text-sm font-medium">Filters</span>
        {(filters.categories.length > 0 || filters.types.length > 0 || filters.priorities.length > 0 || filters.status !== 'all') && (
          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
            theme === 'dark' ? 'bg-accent-teal text-white' : 'bg-teal-500 text-white'
          }`}>
            Active
          </span>
        )}
      </button>

      {/* Filter Options */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className={`mt-4 p-4 rounded-xl ${
            theme === 'dark'
              ? 'bg-dark-cardHover border border-accent-teal/20'
              : 'bg-white border border-gray-200'
          }`}
        >
          {/* Status Filter */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Status
            </label>
            <div className="flex gap-2">
              {(['all', 'completed', 'incomplete'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setTempFilters({ ...tempFilters, status })}
                  className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                    tempFilters.status === status
                      ? theme === 'dark'
                        ? 'bg-accent-teal text-white'
                        : 'bg-teal-500 text-white'
                      : theme === 'dark'
                        ? 'bg-dark-bg text-gray-400 hover:bg-dark-bg/80'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Type
            </label>
            <div className="flex flex-wrap gap-2">
              {(['regular', 'important', 'holiday'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    const types = tempFilters.types.includes(type)
                      ? tempFilters.types.filter(t => t !== type)
                      : [...tempFilters.types, type];
                    setTempFilters({ ...tempFilters, types });
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                    tempFilters.types.includes(type)
                      ? theme === 'dark'
                        ? 'bg-accent-teal text-white'
                        : 'bg-teal-500 text-white'
                      : theme === 'dark'
                        ? 'bg-dark-bg text-gray-400 hover:bg-dark-bg/80'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Priority
            </label>
            <div className="flex flex-wrap gap-2">
              {(['low', 'medium', 'high'] as const).map((priority) => (
                <button
                  key={priority}
                  onClick={() => {
                    const priorities = tempFilters.priorities.includes(priority)
                      ? tempFilters.priorities.filter(p => p !== priority)
                      : [...tempFilters.priorities, priority];
                    setTempFilters({ ...tempFilters, priorities });
                  }}
                  className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                    tempFilters.priorities.includes(priority)
                      ? theme === 'dark'
                        ? 'bg-accent-teal text-white'
                        : 'bg-teal-500 text-white'
                      : theme === 'dark'
                        ? 'bg-dark-bg text-gray-400 hover:bg-dark-bg/80'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          {categories.length > 0 && (
            <div className="mb-4">
              <label className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Categories
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      const cats = tempFilters.categories.includes(category)
                        ? tempFilters.categories.filter(c => c !== category)
                        : [...tempFilters.categories, category];
                      setTempFilters({ ...tempFilters, categories: cats });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      tempFilters.categories.includes(category)
                        ? theme === 'dark'
                          ? 'bg-accent-teal text-white'
                          : 'bg-teal-500 text-white'
                        : theme === 'dark'
                          ? 'bg-dark-bg text-gray-400 hover:bg-dark-bg/80'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            {/* Apply Filters Button */}
            <button
              onClick={() => {
                onFiltersChange(tempFilters);
                setShowFilters(false);
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                theme === 'dark'
                  ? 'bg-accent-teal hover:bg-accent-green text-white'
                  : 'bg-teal-500 hover:bg-teal-600 text-white'
              }`}
            >
              <Check size={18} />
              Apply Filters
            </button>

            {/* Clear Filters */}
            <button
              onClick={() => {
                const clearedFilters = {
                  searchQuery: filters.searchQuery,
                  categories: [],
                  types: [],
                  priorities: [],
                  status: 'all' as const,
                };
                setTempFilters(clearedFilters);
                onFiltersChange(clearedFilters);
              }}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  : 'bg-red-100 text-red-600 hover:bg-red-200'
              }`}
            >
              Clear
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SearchBar;
