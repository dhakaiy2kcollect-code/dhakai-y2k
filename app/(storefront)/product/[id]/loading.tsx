export default function Loading() {
  return (
    <div className="min-h-screen pt-20 pb-20 px-6 md:px-16 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="h-6 w-32 bg-gray-800 animate-pulse mb-8"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          <div className="aspect-square bg-gray-800 animate-pulse"></div>
          <div className="flex flex-col justify-center gap-6">
            <div className="h-4 w-20 bg-gray-800 animate-pulse"></div>
            <div className="h-16 w-3/4 bg-gray-800 animate-pulse"></div>
            <div className="h-10 w-32 bg-gray-800 animate-pulse"></div>
            <div className="h-8 w-40 bg-gray-800 animate-pulse"></div>
            <div className="h-20 w-full bg-gray-800 animate-pulse"></div>
            <div className="h-12 w-full bg-gray-800 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}