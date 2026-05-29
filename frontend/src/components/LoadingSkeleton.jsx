export const CardSkeleton = () => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-peony/10 shadow-sm p-4 space-y-4 animate-pulse">
      {/* Thumbnail placeholder */}
      <div className="aspect-[4/3] w-full rounded-2xl bg-peony/10" />
      
      {/* Meta placeholder */}
      <div className="flex gap-2">
        <div className="h-3 w-12 bg-peony/10 rounded" />
        <div className="h-3 w-16 bg-peony/10 rounded" />
      </div>

      {/* Title placeholder */}
      <div className="space-y-2">
        <div className="h-5 w-5/6 bg-peony/15 rounded-md" />
        <div className="h-5 w-2/3 bg-peony/15 rounded-md" />
      </div>

      {/* Summary placeholder */}
      <div className="space-y-1.5 pt-2">
        <div className="h-3 w-full bg-peony/10 rounded" />
        <div className="h-3 w-full bg-peony/10 rounded" />
        <div className="h-3 w-3/4 bg-peony/10 rounded" />
      </div>

      {/* Footer placeholder */}
      <div className="flex justify-between items-center pt-4 border-t border-peony/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-peony/15" />
          <div className="h-3 w-16 bg-peony/10 rounded" />
        </div>
        <div className="flex gap-2">
          <div className="w-4 h-4 bg-peony/10 rounded-full" />
          <div className="w-4 h-4 bg-peony/10 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export const DetailSkeleton = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8 animate-pulse">
      {/* Category tag */}
      <div className="h-6 w-20 bg-peony/15 rounded-full mx-auto" />
      
      {/* Title */}
      <div className="space-y-3">
        <div className="h-10 w-full bg-peony/15 rounded-md mx-auto" />
        <div className="h-10 w-5/6 bg-peony/15 rounded-md mx-auto" />
      </div>

      {/* Author and stats */}
      <div className="flex justify-center items-center gap-4 py-4 border-y border-peony/10">
        <div className="w-10 h-10 rounded-full bg-peony/15" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-24 bg-peony/15 rounded" />
          <div className="h-3 w-32 bg-peony/10 rounded" />
        </div>
      </div>

      {/* Banner image */}
      <div className="w-full h-[400px] rounded-3xl bg-peony/10" />

      {/* Content paragraphs */}
      <div className="space-y-3 pt-4">
        <div className="h-4 w-full bg-peony/10 rounded" />
        <div className="h-4 w-full bg-peony/10 rounded" />
        <div className="h-4 w-5/6 bg-peony/10 rounded" />
        <div className="h-4 w-full bg-peony/10 rounded" />
        <div className="h-4 w-4/5 bg-peony/10 rounded" />
      </div>
    </div>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Metrics widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-peony/10 h-28" />
        <div className="bg-white p-6 rounded-3xl border border-peony/10 h-28" />
        <div className="bg-white p-6 rounded-3xl border border-peony/10 h-28" />
      </div>

      {/* Table grid */}
      <div className="bg-white rounded-3xl border border-peony/10 p-6 space-y-4">
        <div className="h-6 w-32 bg-peony/15 rounded" />
        <div className="space-y-3 pt-4">
          <div className="h-10 w-full bg-peony/10 rounded-xl" />
          <div className="h-10 w-full bg-peony/10 rounded-xl" />
          <div className="h-10 w-full bg-peony/10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
