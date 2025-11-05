const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const CardSkeleton = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
      <div className="animate-pulse space-y-3">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-gray-200"></div>
          <div className="space-y-1">
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
            <div className="h-3 w-16 bg-gray-100 rounded"></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-100 rounded w-1/2"></div>
        </div>
        <div className="h-4 bg-gray-100 rounded w-full"></div>
        <div className="h-4 bg-gray-100 rounded w-5/6"></div>
        <div className="flex justify-between items-center pt-2">
          <div className="h-8 w-20 bg-gray-200 rounded"></div>
          <div className="flex space-x-2">
            <div className="h-8 w-8 bg-gray-100 rounded-full"></div>
            <div className="h-8 w-8 bg-gray-100 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const ListSkeleton = () => (
    <div className="space-y-2">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="animate-pulse flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-100 rounded w-1/2"></div>
          </div>
          <div className="h-3 w-10 bg-gray-100 rounded"></div>
        </div>
      ))}
    </div>
  );

  if (type === 'card') {
    return (
      <div className="space-y-4">
        {[...Array(count)].map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return <ListSkeleton />;
};

export default LoadingSkeleton;
