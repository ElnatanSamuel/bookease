"use client";

import { useState } from "react";
import { useBooking, Service, Staff } from "../../context/BookingContext";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Calendar,
  Clock,
  User,
  CreditCard,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Star,
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  formatTime,
  generateTimeSlots,
} from "../../lib/utils";
import { useRouter } from "next/navigation";

interface BookingFlowProps {
  preSelectedServiceId?: string;
}

export default function BookingFlow({
  preSelectedServiceId,
}: BookingFlowProps) {
  const router = useRouter();
  const { services, staff, addBooking } = useBooking();
  const { user } = useAuth();
  const { addNotification } = useNotification();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(
    preSelectedServiceId
      ? services.find((s) => s.id === preSelectedServiceId) || null
      : null
  );
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");

  const steps = [
    { number: 1, title: "Select Service", icon: Calendar },
    { number: 2, title: "Choose Staff", icon: User },
    { number: 3, title: "Date & Time", icon: Clock },
    { number: 4, title: "Payment", icon: CreditCard },
    { number: 5, title: "Confirmation", icon: CheckCircle },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirmBooking = () => {
    if (
      !selectedService ||
      !selectedStaff ||
      !selectedDate ||
      !selectedTime ||
      !user
    ) {
      return;
    }

    addBooking({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      staffId: selectedStaff.id,
      staffName: selectedStaff.name,
      clientId: user.id,
      clientName: user.name,
      date: selectedDate,
      time: selectedTime,
      duration: selectedService.duration,
      price: selectedService.price,
      status: "pending",
      notes,
    });

    addNotification({
      type: "success",
      title: "Booking Confirmed!",
      message: `Your appointment for ${selectedService.name} has been booked.`,
    });

    setCurrentStep(5);
  };

  const timeSlots = generateTimeSlots();

  // Get available dates (next 30 days)
  const availableDates = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split("T")[0];
  });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;

            return (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isCompleted
                        ? "bg-green-500 text-white"
                        : isActive
                        ? "bg-primary-500 text-white shadow-glow"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${
                      isActive
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all ${
                      isCompleted
                        ? "bg-green-500"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
          <CardDescription>
            {currentStep === 1 && "Choose the service you'd like to book"}
            {currentStep === 2 && "Select your preferred staff member"}
            {currentStep === 3 && "Pick a date and time for your appointment"}
            {currentStep === 4 && "Complete your payment information"}
            {currentStep === 5 && "Your booking is confirmed!"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Step 1: Select Service */}
          {currentStep === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedService?.id === service.id
                      ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                  }`}
                >
                  {service.image && (
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                  )}
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{service.category}</Badge>
                    <div className="text-right">
                      <p className="font-bold text-primary-600">
                        {formatCurrency(service.price)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {service.duration} min
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 2: Choose Staff */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {staff.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedStaff(member)}
                  className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedStaff?.id === member.id
                      ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {member.role}
                      </p>
                      <div className="flex items-center mt-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm font-medium">
                          {member.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 3: Date & Time */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <Label>Select Date</Label>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {availableDates.slice(0, 10).map((date) => {
                    const dateObj = new Date(date);
                    const isSelected = selectedDate === date;
                    return (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          isSelected
                            ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                            : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                        }`}
                      >
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {dateObj.toLocaleDateString("en-US", {
                            weekday: "short",
                          })}
                        </p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {dateObj.getDate()}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedDate && (
                <div>
                  <Label>Select Time</Label>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {timeSlots.slice(0, 16).map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            isSelected
                              ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                          }`}
                        >
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {formatTime(time)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full mt-2 p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  placeholder="Any special requests or information..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <Label>Payment Method</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === "card"
                        ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <CreditCard className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                    <p className="font-medium text-gray-900 dark:text-white">
                      Credit Card
                    </p>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("cash")}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === "cash"
                        ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <CreditCard className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                    <p className="font-medium text-gray-900 dark:text-white">
                      Pay at Venue
                    </p>
                  </button>
                </div>
              </div>

              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      className="mt-2"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" className="mt-2" />
                    </div>
                  </div>
                </div>
              )}

              {/* Booking Summary */}
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Booking Summary
                </h4>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Service:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {selectedService?.name}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Staff:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {selectedStaff?.name}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Date & Time:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatDate(selectedDate)} at {formatTime(selectedTime)}
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Total:
                  </span>
                  <span className="font-bold text-primary-600">
                    {formatCurrency(selectedService?.price || 0)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {currentStep === 5 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Booking Confirmed!
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Your appointment has been successfully booked
              </p>

              <div className="max-w-md mx-auto p-6 rounded-lg bg-gray-50 dark:bg-gray-800 space-y-3 text-left mb-8">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Service:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {selectedService?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Staff:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {selectedStaff?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Date:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatDate(selectedDate)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Time:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatTime(selectedTime)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Total Paid:
                  </span>
                  <span className="font-bold text-green-600">
                    {formatCurrency(selectedService?.price || 0)}
                  </span>
                </div>
              </div>

              <Button
                onClick={() => router.push("/client/dashboard")}
                size="lg"
              >
                Go to Dashboard
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      {currentStep < 5 && (
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          {currentStep < 4 ? (
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !selectedService) ||
                (currentStep === 2 && !selectedStaff) ||
                (currentStep === 3 && (!selectedDate || !selectedTime))
              }
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleConfirmBooking}>
              Confirm Booking
              <CheckCircle className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
