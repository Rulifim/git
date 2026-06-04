import React from "react";

const UserReposSkeleton = ({ count = 4 }) => {
  return (
    <div className="mt-6 animate-pulse rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-4 h-4 w-32 rounded bg-gray-200" />
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-gray-100 bg-gray-50 p-3"
          >
            <div className="mb-2 h-3 w-40 rounded bg-gray-200" />
            <div className="mb-2 h-3 w-3/4 rounded bg-gray-100" />
            <div className="flex items-center justify-between">
              <div className="h-3 w-16 rounded bg-gray-200" />
              <div className="h-3 w-20 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserReposSkeleton;