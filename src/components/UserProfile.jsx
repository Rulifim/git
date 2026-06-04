import React from "react";
import { useUserProfile } from "../hooks/useUserProfile";
import UserProfileSkeleton from "./UserProfileSkeleton";

const UserProfile = ({ username }) => {
  const userQuery = useUserProfile(username);

  if (userQuery.isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
        {error?.message || "Ошибка загрузки профиля"}
      </div>
    );
  }
  if (userQuery.isLoading) {
    return <UserProfileSkeleton />; 
  }
  const user = userQuery.data;
  if (!user) return <div>Пользователь не найден</div>;

  return (
    <div className="max-w-lg mx-auto p-4 border rounded shadow">
      <div className="flex items-center mb-4">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-16 h-16 rounded-full mr-4"
        />
        <div>
          <h2 className="text-xl font-bold">
            {user.name || user.login}
          </h2>
          <p className="text-sm text-gray-600">@{user.login}</p>
        </div>
      </div>

      {user.bio && (
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-gray-700">Bio</h3>
          <p className="text-sm">{user.bio}</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <div>
          <div className="font-bold">{user.public_repos}</div>
          <div>Репозитории</div>
        </div>
        <div>
          <div className="font-bold">{user.followers}</div>
          <div>Followers</div>
        </div>
        <div>
          <div className="font-bold">{user.following}</div>
          <div>Following</div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;