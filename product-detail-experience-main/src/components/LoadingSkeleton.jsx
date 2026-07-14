export default function LoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse space-y-12">
      
      {/* Breadcrumb skeleton */}
      <div className="h-4 bg-neutral-200 rounded w-1/4"></div>

      {/* Main Grid: Left Gallery, Right Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Images Gallery & Accordions (7 Columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Large Image */}
          <div className="aspect-square w-full bg-neutral-200 rounded-3xl"></div>
          
          {/* Thumbnails Row */}
          <div className="flex gap-4">
            {[1, 2, 3, 4].map(idx => (
              <div key={idx} className="w-20 h-20 bg-neutral-200 rounded-2xl flex-shrink-0"></div>
            ))}
          </div>

          <hr className="border-neutral-200" />

          {/* Description & Specifications skeleton */}
          <div className="space-y-3 py-4">
            <div className="h-6 bg-neutral-200 rounded w-1/3"></div>
            <div className="h-4 bg-neutral-200 rounded w-full"></div>
            <div className="h-4 bg-neutral-200 rounded w-full"></div>
            <div className="h-4 bg-neutral-200 rounded w-2/3"></div>
          </div>
        </div>

        {/* Right Side: Product Details & Actions (5 Columns) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Title, Brand, Category */}
          <div className="space-y-3">
            <div className="h-4 bg-neutral-200 rounded w-1/4"></div>
            <div className="h-10 bg-neutral-200 rounded w-3/4"></div>
            <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-3">
            <div className="h-5 bg-neutral-200 rounded w-12"></div>
            <div className="h-5 bg-neutral-200 rounded w-24"></div>
          </div>

          <hr className="border-neutral-100" />

          {/* Price Block */}
          <div className="space-y-3">
            <div className="flex items-baseline space-x-2">
              <div className="h-9 bg-neutral-200 rounded w-28"></div>
              <div className="h-5 bg-neutral-200 rounded w-16"></div>
              <div className="h-5 bg-neutral-200 rounded w-12"></div>
            </div>
            <div className="h-4 bg-neutral-200 rounded w-1/3"></div>
          </div>

          {/* Buttons CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="h-14 bg-neutral-200 rounded-2xl flex-1"></div>
            <div className="h-14 bg-neutral-200 rounded-2xl flex-1"></div>
          </div>

          {/* Highlights & specs grid */}
          <div className="border border-neutral-100 rounded-3xl p-5 space-y-4">
            <div className="h-6 bg-neutral-200 rounded w-1/4"></div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="space-y-2">
                  <div className="h-3 bg-neutral-200 rounded w-1/2"></div>
                  <div className="h-5 bg-neutral-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
