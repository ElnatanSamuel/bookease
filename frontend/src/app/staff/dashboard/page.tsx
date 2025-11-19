"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import { useAuth } from "../../../context/AuthContext";
import { useBooking } from "../../../context/BookingContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Calendar, Clock, Users, CheckCircle, AlertCircle } from "lucide-react";
import { formatDate, formatTime, getStatusColor } from "../../../lib/utils";

export default function StaffDashboard() {
  const { user } = useAuth();
  const { bookings } = useBooking();

  // Filter bookings for current staff member
  const staffBookings = bookings.filter((b) => b.staffId === user?.id);
  const todayBookings = staffBookings.filter((b) => {
    const bookingDate = new Date(b.date);
    const today = new Date();
    return bookingDate.toDateString() === today.toDateString();
  });
  const pendingBookings = staffBookings.filter((b) => b.status === "pending");
  const completedToday = todayBookings.filter((b) => b.status === "completed");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
            Good day, {user?.name?.split(" ")[0]}!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Here's your schedule for today
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Today's Appointments
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {todayBookings.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Pending Confirmations
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {pendingBookings.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Completed Today
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {completedToday.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Total Clients
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                    {new Set(staffBookings.map((b) => b.clientId)).size}
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/20 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-secondary-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Your appointments for today</CardDescription>
          </CardHeader>
          <CardContent>
            {todayBookings.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  No appointments scheduled for today
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {todayBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {formatTime(booking.time)} - {booking.serviceName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Client: {booking.clientName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Duration: {booking.duration} minutes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status}
                      </Badge>
                      {booking.status === "pending" && (
                        <Button size="sm">Confirm</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Confirmations */}
        {pendingBookings.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Pending Confirmations</CardTitle>
              <CardDescription>
                Bookings awaiting your confirmation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-yellow-200 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-900/10"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                        <AlertCircle className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {booking.serviceName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {booking.clientName} • {formatDate(booking.date)} at{" "}
                          {formatTime(booking.time)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        Decline
                      </Button>
                      <Button size="sm">Confirm</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="card-hover cursor-pointer">
            <CardContent className="p-6 text-center">
              <Calendar className="w-8 h-8 text-primary-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                View Full Schedule
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                See all your upcoming appointments
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover cursor-pointer">
            <CardContent className="p-6 text-center">
              <Clock className="w-8 h-8 text-secondary-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Manage Availability
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Update your working hours
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover cursor-pointer">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Client List
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View and manage your clients
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
