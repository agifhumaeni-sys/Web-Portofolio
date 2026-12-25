import { prisma } from "@/lib/prisma";
import { DashboardCharts } from "@/component/admin/dashboard-chart";

export default async function AdminDashboardPage() {
  const [totalProducts, publishedProducts] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isPublished: true } }),
  ]);

  const publishRate =
    totalProducts > 0
      ? Math.round((publishedProducts / totalProducts) * 100)
      : 0;

  return (
    <div className="grid grid-cols-12 gap-5">
      {/* Kolom Kiri (9 cols) */}
      <div className="col-span-12 xl:col-span-9 space-y-5">
        {/* 3 KPI Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-orange-50/80 border border-orange-100 p-5">
            <p className="text-xs text-slate-500">Total Products</p>
            <p className="text-3xl font-bold mt-2">{totalProducts}</p>
            <p className="text-xs text-emerald-600 mt-2">Synced with DB</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs text-slate-500">Published</p>
            <p className="text-3xl font-bold mt-2">{publishedProducts}</p>
            <p className="text-xs text-slate-500 mt-2">{publishRate}% live</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs text-slate-500">Draft / Hidden</p>
            <p className="text-3xl font-bold mt-2">
              {totalProducts - publishedProducts}
            </p>
            <p className="text-xs text-amber-600 mt-2">Needs review</p>
          </div>
        </div>

        {/* Chart Line + Target */}
        <DashboardCharts publishRate={publishRate} />
      </div>

      {/* Kolom Kanan (3 cols): Top Categories / Distribution */}
      <div className="col-span-12 xl:col-span-3 rounded-2xl bg-white border border-slate-200 p-5 h-fit">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Catalog Status</h2>
          <span className="text-xs text-slate-400">Live</span>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Published</span>
            <span className="font-semibold">{publishedProducts}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Unpublished</span>
            <span className="font-semibold">
              {totalProducts - publishedProducts}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
