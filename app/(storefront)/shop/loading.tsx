export default function Loading() {
  return (
    <div className="min-h-screen w-full pt-32 pb-20 px-6 md:px-16 bg-bg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-gray-800 pb-8">
        <div>
          <div className="h-16 w-64 bg-gray-800 animate-pulse mb-4"></div>
          <div className="h-4 w-32 bg-gray-800 animate-pulse"></div>
        </div>
        <div className="h-12 w-full md:w-80 bg-gray-800 animate-pulse"></div>
      </div>

      <div className="flex gap-3 mb-10">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-10 w-24 bg-gray-800 animate-pulse"></div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col gap-4">
            <div className="aspect-square bg-gray-800 animate-pulse"></div>
            <div className="h-6 w-3/4 bg-gray-800 animate-pulse"></div>
            <div className="h-4 w-1/4 bg-gray-800 animate-pulse"></div>
          </div>
        ))}
      </div>
    </div>
  );
}