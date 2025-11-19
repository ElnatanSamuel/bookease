"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Clock, Plus } from "lucide-react";

export default function StaffAvailabilityPage() {
  const availability = [
    { day: "Monday", hours: "9:00 AM - 5:00 PM", isAvailable: true },
    { day: "Tuesday", hours: "9:00 AM - 5:00 PM", isAvailable: true },
    { day: "Wednesday", hours: "9:00 AM - 5:00 PM", isAvailable: true },
    { day: "Thursday", hours: "9:00 AM - 5:00 PM", isAvailable: true },
    { day: "Friday", hours: "9:00 AM - 3:00 PM", isAvailable: true },
    { day: "Saturday", hours: "Unavailable", isAvailable: false },
    { day: "Sunday", hours: "Unavailable", isAvailable: false },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Availability
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your working hours
            </p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Time Off
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {availability.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {item.day}
                      </p>
                      <p
                        className={`text-sm ${
                          item.isAvailable
                            ? "text-gray-600 dark:text-gray-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {item.hours}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
