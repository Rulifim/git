import React from "react";

const UserProfileSkeleton = () => {
  return (
    <div className="animate-pulse max-w-lg rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-40 rounded bg-gray-200" />
          <div className="h-3 w-24 rounded bg-gray-100" />
        </div>
      </div>

      <div className="mb-4 space-y-2">
        <div className="h-3 w-full rounded bg-gray-100" />
        <div className="h-3 w-3/4 rounded bg-gray-100" />
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-1">
            <div className="mx-auto h-4 w-10 rounded bg-gray-200" />
            <div className="mx-auto h-3 w-16 rounded bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserProfileSkeleton;