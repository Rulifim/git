const RepoListSkeleton = () => {
  return (
    <ul className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="rounded border border-gray-200 bg-white p-3 animate-pulse">
          <div className="h-5 w-2/3 rounded bg-gray-200" />
          <div className="mt-2 h-4 w-full rounded bg-gray-200" />
          <div className="mt-2 h-4 w-5/6 rounded bg-gray-200" />
          <div className="mt-3 h-3 w-24 rounded bg-gray-200" />
        </li>
      ))}
    </ul>
    
  );
};

export default RepoListSkeleton;