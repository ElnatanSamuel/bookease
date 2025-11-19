"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import { Card, CardContent } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Plus, Mail, Phone, Star } from "lucide-react";

export default function AdminStaffPage() {
  const staff = [
    {
      id: 1,
      name: "John Doe",
      role: "Senior Stylist",
      email: "john@bookease.com",
      phone: "+1 234 567 8900",
      rating: 4.9,
      bookings: 156,
      status: "active",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Hair Specialist",
      email: "jane@bookease.com",
      phone: "+1 234 567 8901",
      rating: 4.8,
      bookings: 142,
      status: "active",
    },
    {
      id: 3,
      name: "Mike Johnson",
      role: "Barber",
      email: "mike@bookease.com",
      phone: "+1 234 567 8902",
      rating: 4.7,
      bookings: 98,
      status: "active",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Staff Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your team members
            </p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Staff
          </Button>
        </div>

        <div className="grid gap-4">
          {staff.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={`https://ui-avatars.com/api/?name=${member.name}&background=0ea5e9&color=fff`}
                      alt={member.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {member.name}
                        </h3>
                        <Badge variant="success">{member.status}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {member.role}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Mail className="w-4 h-4" />
                          <span>{member.email}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Phone className="w-4 h-4" />
                          <span>{member.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {member.rating}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {member.bookings} bookings
                    </p>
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
