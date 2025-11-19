"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DashboardLayout from "../../../../components/layout/DashboardLayout";
import BookingFlow from "../../../../components/booking/BookingFlow";

function BookingContent() {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get("service");

  return <BookingFlow preSelectedServiceId={serviceId || undefined} />;
}

export default function NewBookingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
            Book a Service
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Follow the steps to complete your booking
          </p>
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <BookingContent />
        </Suspense>
      </div>
    </DashboardLayout>
  );
}
