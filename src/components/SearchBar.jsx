import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearch("");
    onSearch("");
  };

  return (
    <div className="mt-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Поиск пользователя GitHub..."
          className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-500"
        />
        <button
          type="button"
          onClick={handleClear}
          className="rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100"
        >
          Очистить
        </button>
      </div>
    </div>
  );
};

export default SearchBar;