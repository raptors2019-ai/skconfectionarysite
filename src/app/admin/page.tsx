"use client";

export const dynamic = "force-dynamic";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Package,
  ShoppingCart,
  MessageSquare,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const products = useQuery(api.products.list, {});
  const orders = useQuery(api.orders.list, {});
  const inquiries = useQuery(api.inquiries.list, {});

  const pendingOrders = orders?.filter((o) => o.status === "pending") || [];
  const newInquiries = inquiries?.filter((i) => i.status === "new") || [];
  const totalRevenue =
    orders
      ?.filter((o) => o.status === "completed")
      .reduce((sum, o) => sum + o.total, 0) || 0;

  const stats = [
    {
      name: "Total Products",
      value: products?.length ?? 0,
      icon: Package,
      href: "/admin/products",
      color: "bg-blue-500",
    },
    {
      name: "Pending Orders",
      value: pendingOrders.length,
      icon: ShoppingCart,
      href: "/admin/orders",
      color: "bg-amber-500",
    },
    {
      name: "New Inquiries",
      value: newInquiries.length,
      icon: MessageSquare,
      href: "/admin/inquiries",
      color: "bg-rose",
    },
    {
      name: "Total Revenue",
      value: new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD",
      }).format(totalRevenue),
      icon: DollarSign,
      href: "/admin/orders",
      color: "bg-green-500",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-serif text-brown mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.name} href={stat.href}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-brown-light">{stat.name}</p>
                      <p className="text-2xl font-serif text-brown mt-1">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-serif text-brown">
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            {orders === undefined ? (
              <p className="text-brown-light">Loading...</p>
            ) : orders.length === 0 ? (
              <p className="text-brown-light">No orders yet</p>
            ) : (
              <div className="space-y-4">
                {orders.slice(0, 5).map((order) => (
                  <div
                    key={order._id}
                    className="flex items-center justify-between py-2 border-b border-cream last:border-0"
                  >
                    <div>
                      <p className="font-medium text-brown">
                        {order.customerName || order.customerEmail}
                      </p>
                      <p className="text-sm text-brown-light">
                        {order.items.length} item(s)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-rose">
                        {new Intl.NumberFormat("en-CA", {
                          style: "currency",
                          currency: "CAD",
                        }).format(order.total)}
                      </p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          order.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : order.status === "pending"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-serif text-brown">
              Recent Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            {inquiries === undefined ? (
              <p className="text-brown-light">Loading...</p>
            ) : inquiries.length === 0 ? (
              <p className="text-brown-light">No inquiries yet</p>
            ) : (
              <div className="space-y-4">
                {inquiries.slice(0, 5).map((inquiry) => (
                  <div
                    key={inquiry._id}
                    className="flex items-center justify-between py-2 border-b border-cream last:border-0"
                  >
                    <div>
                      <p className="font-medium text-brown">
                        {inquiry.fullName}
                      </p>
                      <p className="text-sm text-brown-light">
                        {inquiry.serviceType || "General Inquiry"}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        inquiry.status === "new"
                          ? "bg-rose/10 text-rose"
                          : inquiry.status === "contacted"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {inquiry.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
