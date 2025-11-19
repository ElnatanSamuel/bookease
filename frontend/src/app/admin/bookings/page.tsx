"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Input } from "../../../components/ui/input";
import { Search, Calendar, User, DollarSign } from "lucide-react";

export default function AdminBookingsPage() {
  const bookings = [
    {
      id: "BK001",
      client: "Sarah Johnson",
      staff: "John Doe",
      service: "Hair Styling",
      date: "2024-01-20",
      time: "10:00 AM",
      amount: "$80",
      status: "confirmed",
    },
    {
      id: "BK002",
      client: "Michael Chen",
      staff: "Jane Smith",
      service: "Haircut",
      date: "2024-01-20",
      time: "11:30 AM",
      amount: "$45",
      status: "pending",
    },
    {
      id: "BK003",
      client: "Emma Davis",
      staff: "John Doe",
      service: "Color Treatment",
      date: "2024-01-21",
      time: "02:00 PM",
      amount: "$120",
      status: "confirmed",
    },
    {
      id: "BK004",
      client: "John Smith",
      staff: "Jane Smith",
      service: "Beard Trim",
      date: "2024-01-21",
      time: "03:30 PM",
      amount: "$25",
      status: "completed",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            All Bookings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage all appointments
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input placeholder="Search bookings..." className="pl-10" />
        </div>

        <div className="grid gap-4">
          {bookings.map((booking) => (
            <Card
              key={booking.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {booking.service}
                      </h3>
                      <Badge
                        variant={
                          booking.status === "completed"
                            ? "success"
                            : booking.status === "confirmed"
                            ? "info"
                            : "warning"
                        }
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <User className="w-4 h-4" />
                        <div>
                          <p className="text-xs text-gray-500">Client</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {booking.client}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <User className="w-4 h-4" />
                        <div>
                          <p className="text-xs text-gray-500">Staff</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {booking.staff}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <div>
                          <p className="text-xs text-gray-500">Date & Time</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {booking.date} {booking.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                        <DollarSign className="w-4 h-4" />
                        <div>
                          <p className="text-xs text-gray-500">Amount</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {booking.amount}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
