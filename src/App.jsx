import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import UserProfile from "./components/UserProfile";
import UserRepos from "./components/UserRepos";
import Favourites from "./components/Favourites";
import RepoList from "./components/RepoList";
import RepositoryDetails from "./components/RepositoryDetails";
import "./App.css"

function App() {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSearch = (value) => {
    setSearch(value);
    if (!value.trim()) {
      setSelectedUser(null);
    }
  };

  const homeElement = (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">GitHub User Explorer</h1>

      <Favourites onSelect={setSelectedUser} />

      {!selectedUser ? (
        <>
          <SearchBar onSearch={handleSearch} />
          {search.trim() ? (
            <UserList search={search} onSelect={setSelectedUser} />
          ) : (
            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 text-gray-500">
              Введите имя пользователя для поиска
            </div>
          )}
        </>
      ) : (
        <>
          <button
            onClick={() => setSelectedUser(null)}
            className="mb-4 text-blue-500"
          >
            ← Назад к поиску
          </button>
          <UserProfile username={selectedUser} />
          <UserRepos username={selectedUser} />
        </>
      )}
      <RepoList />
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={homeElement} />
      <Route path="/repository" element={<RepositoryDetails />} />
      <Route path="/repository/:owner/:repo" element={<RepositoryDetails />} />
    </Routes>
  );
}

export default App;