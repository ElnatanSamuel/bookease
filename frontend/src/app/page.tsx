"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { DotPattern } from "../components/ui/dot-pattern";
import { GridPattern } from "../components/ui/grid-pattern";
import BeamsBackground from "../components/ui/beams-background";
import {
  Calendar,
  Clock,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  BarChart3,
  Bell,
  Settings,
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description:
        "Book appointments in seconds with our intuitive calendar interface",
      color: "text-primary-600",
      bg: "bg-primary-100 dark:bg-primary-900/20",
    },
    {
      icon: Clock,
      title: "Real-time Availability",
      description:
        "See available time slots instantly and get immediate confirmation",
      color: "text-secondary-600",
      bg: "bg-secondary-100 dark:bg-secondary-900/20",
    },
    {
      icon: Users,
      title: "Multi-role Support",
      description: "Separate dashboards for clients, staff, and administrators",
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-900/20",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Your data is protected with enterprise-grade security",
      color: "text-yellow-600",
      bg: "bg-yellow-100 dark:bg-yellow-900/20",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance for smooth and responsive experience",
      color: "text-red-600",
      bg: "bg-red-100 dark:bg-red-900/20",
    },
    {
      icon: Star,
      title: "Top-rated Service",
      description: "Trusted by thousands of businesses worldwide",
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-900/20",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Salon Owner",
      content:
        "BookEase transformed how we manage appointments. Our no-show rate dropped by 60%!",
      avatar:
        "https://ui-avatars.com/api/?name=Sarah+Johnson&background=0ea5e9&color=fff",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Clinic Manager",
      content:
        "The best booking system we've used. Simple, powerful, and our clients love it.",
      avatar:
        "https://ui-avatars.com/api/?name=Michael+Chen&background=a855f7&color=fff",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Freelance Consultant",
      content:
        "As a solo practitioner, this system helps me look professional and stay organized.",
      avatar:
        "https://ui-avatars.com/api/?name=Emma+Davis&background=10b981&color=fff",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Navigation - Full Width */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="w-full px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold font-display text-gray-900 dark:text-white">
                BookEase
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Dot Pattern Background */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-gray-950">
        {/* Dot Pattern - Sharp in center, blurred at edges */}
        <div className="absolute inset-0">
          {/* Center dots - sharp */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(0,0,0,0.2) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent)",
            }}
          />
          {/* Outer dots - blurred */}
          <div
            className="absolute inset-0 blur-[2px]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(0,0,0,0.18) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse 100% 80% at 50% 50%, transparent 40%, black 60%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 100% 80% at 50% 50%, transparent 40%, black 60%, transparent 100%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800 shadow-lg">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">
                Trusted by 10,000+ businesses
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white font-display leading-tight">
              Simplify Your
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Booking Experience
              </span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              The modern booking and scheduling platform designed for small
              businesses, salons, clinics, and freelancers. Manage appointments
              effortlessly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-shadow"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Stats - Simple Text */}
            <div className="flex flex-wrap items-center justify-center gap-12 pt-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                  10K+
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Active Users
                </p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                  50K+
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Bookings/Month
                </p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                  4.9
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Rating
                </p>
              </div>
            </div>

            {/* Dashboard Preview Image */}
            <div className="pt-12 max-w-6xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-8">
                  {/* Mock Dashboard UI */}
                  <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg h-full p-6 space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <BarChart3 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            Dashboard
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Welcome back!
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                          <Bell className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                          <Settings className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                        </div>
                      </div>
                    </div>
                    {/* Stats Cards */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4">
                        <p className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                          Total Bookings
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                          142
                        </p>
                      </div>
                      <div className="bg-secondary-50 dark:bg-secondary-900/20 rounded-lg p-4">
                        <p className="text-xs text-secondary-600 dark:text-secondary-400 font-medium">
                          Revenue
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                          $8.4K
                        </p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                        <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                          Clients
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                          89
                        </p>
                      </div>
                    </div>
                    {/* Chart Placeholder */}
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg h-32 flex items-end justify-around p-4 space-x-2">
                      <div
                        className="w-full bg-primary-400 dark:bg-primary-600 rounded-t"
                        style={{ height: "60%" }}
                      />
                      <div
                        className="w-full bg-primary-300 dark:bg-primary-700 rounded-t"
                        style={{ height: "80%" }}
                      />
                      <div
                        className="w-full bg-primary-400 dark:bg-primary-600 rounded-t"
                        style={{ height: "70%" }}
                      />
                      <div
                        className="w-full bg-primary-500 dark:bg-primary-500 rounded-t"
                        style={{ height: "90%" }}
                      />
                      <div
                        className="w-full bg-primary-400 dark:bg-primary-600 rounded-t"
                        style={{ height: "75%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-50 via-primary-50/20 to-gray-50 dark:from-gray-800 dark:via-primary-950/20 dark:to-gray-800" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white font-display mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Powerful features to streamline your booking process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="card-hover">
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <Icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works - With Magic UI Grid Background */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-gray-900">
        {/* Base background */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />

        {/* Magic UI Grid Pattern */}
        <GridPattern width={40} height={40} className="opacity-60" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white font-display mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Create Account",
                description: "Sign up and set up your profile in minutes",
              },
              {
                step: "2",
                title: "Add Services",
                description: "List your services with pricing and duration",
              },
              {
                step: "3",
                title: "Start Booking",
                description: "Share your link and start accepting bookings",
              },
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 dark:from-primary-600 dark:to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                  <span className="text-2xl font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary-300 to-transparent dark:from-primary-700" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 overflow-hidden">
        {/* Magic UI Dot Pattern */}
        <DotPattern
          width={16}
          height={16}
          cx={1}
          cy={1}
          cr={0.5}
          className="fill-primary-400/30 dark:fill-primary-600/30"
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white font-display mb-4">
              Loved by Businesses
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              See what our customers have to say
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Full Width */}
      <footer className="py-12 px-6 sm:px-8 lg:px-12 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="w-full">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-display text-gray-900 dark:text-white">
                BookEase
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <Link
                href="/login"
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                Get Started
              </Link>
              <p className="text-gray-600 dark:text-gray-400">
                © 2024 BookEase. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
