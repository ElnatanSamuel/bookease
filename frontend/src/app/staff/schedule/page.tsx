"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Calendar, Clock, User, MapPin } from "lucide-react";

export default function StaffSchedulePage() {
  const appointments = [
    {
      id: 1,
      time: "09:00 AM",
      duration: "60 min",
      client: "Sarah Johnson",
      service: "Hair Styling",
      status: "confirmed",
    },
    {
      id: 2,
      time: "10:30 AM",
      duration: "45 min",
      client: "Michael Chen",
      service: "Haircut",
      status: "confirmed",
    },
    {
      id: 3,
      time: "12:00 PM",
      duration: "90 min",
      client: "Emma Davis",
      service: "Color Treatment",
      status: "pending",
    },
    {
      id: 4,
      time: "02:00 PM",
      duration: "30 min",
      client: "John Smith",
      service: "Beard Trim",
      status: "confirmed",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Schedule
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            View and manage your appointments
          </p>
        </div>

        <div className="grid gap-4">
          {appointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-center justify-center w-20 h-20 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                      <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-1" />
                      <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                        {appointment.time}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {appointment.service}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{appointment.client}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{appointment.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant={
                      appointment.status === "confirmed" ? "success" : "warning"
                    }
                  >
                    {appointment.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
