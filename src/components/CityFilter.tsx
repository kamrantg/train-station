interface CityFilterProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const CityFilter: React.FC<CityFilterProps> = ({
  value,
  onChange,
  placeholder = "Filter by city...",
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <label
        htmlFor="city-filter"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Filter by City
      </label>
      <div className="relative">
        <input
          id="city-filter"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
            aria-label="Clear filter"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
