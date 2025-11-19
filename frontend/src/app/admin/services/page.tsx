"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import { Card, CardContent } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Plus, Clock, DollarSign } from "lucide-react";

export default function AdminServicesPage() {
  const services = [
    {
      id: 1,
      name: "Hair Styling",
      category: "Hair",
      duration: "60 min",
      price: "$80",
      bookings: 245,
    },
    {
      id: 2,
      name: "Haircut",
      category: "Hair",
      duration: "45 min",
      price: "$45",
      bookings: 312,
    },
    {
      id: 3,
      name: "Color Treatment",
      category: "Hair",
      duration: "90 min",
      price: "$120",
      bookings: 156,
    },
    {
      id: 4,
      name: "Beard Trim",
      category: "Grooming",
      duration: "30 min",
      price: "$25",
      bookings: 189,
    },
    {
      id: 5,
      name: "Facial",
      category: "Skincare",
      duration: "60 min",
      price: "$90",
      bookings: 98,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Services
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your service offerings
            </p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {services.map((service) => (
            <Card
              key={service.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {service.category}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                      <DollarSign className="w-4 h-4" />
                      <span>{service.price}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    {service.bookings} bookings
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
