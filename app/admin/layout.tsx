import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  FileText,
  Search,
  Bell,
  MessageSquare,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Insights", href: "/admin/insights", icon: FileText },
  { label: "Message", href: "/admin/contact", icon: MessageSquare },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session || session.user?.role?.toLowerCase() !== "admin") {
    redirect("/");
  }
  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-white relative">
      <aside className="w-full md:w-64 sticky top-17 md:top-18 md:h-[calc(100vh-80px)] md:overflow-y-auto z-20 border-b md:border-b-0 md:border-r border-slate-200 px-3 py-2 md:p-5 flex flex-row md:flex-col justify-between shrink-0 bg-white">
        <nav className="flex flex-row md:flex-col items-center md:items-stretch gap-1 md:space-y-1 overflow-x-auto w-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className="flex items-center gap-3 px-2.5 md:px-3 py-2 md:py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-orange-50 hover:text-[#E87532] transition shrink-0"
              >
                <Icon className="size-4" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col pt-22 md:pt-24 pb-10 px-4 md:px-6 " >
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
