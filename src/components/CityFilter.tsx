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
    <div className="bg-slate-800 rounded-lg shadow-2xl p-4 border border-slate-700">
      <label
        htmlFor="city-filter"
        className="block text-sm font-medium text-amber-400 mb-2"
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
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-slate-100 placeholder-slate-400 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-400 transition"
            aria-label="Clear filter"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
