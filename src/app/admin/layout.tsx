"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Package,
  Image,
  ShoppingCart,
  MessageSquare,
  DollarSign,
  Cake,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Gallery", href: "/admin/gallery", icon: Image },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Inquiries", href: "/admin/inquiries", icon: MessageSquare },
  { name: "Pricing", href: "/admin/pricing", icon: DollarSign },
  { name: "Flavours", href: "/admin/flavours", icon: Cake },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-brown text-white flex-shrink-0">
        <div className="p-6">
          <h1 className="font-serif text-xl text-rose">SK Admin</h1>
        </div>
        <nav className="px-4 space-y-1">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive
                    ? "bg-rose text-white"
                    : "text-cream hover:bg-brown-light"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 w-64 p-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-cream hover:text-rose transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-cream-light overflow-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
