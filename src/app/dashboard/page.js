"use client";
import Header from "@/components/dashboard/Header";
import StatsOverview from "@/components/dashboard/StatsOverview";
import TrafficInfoCards from "@/components/dashboard/TrafficInfoCards";
import TrafficControlMap from "@/components/dashboard/TrafficControlMap.jsx";
import PerformanceAnalytics from "@/components/dashboard/PerformanceAnalytics";
import SystemCapabilities from "@/components/dashboard/SystemCapabilities";
import HackathonSection from "@/components/dashboard/HackathonSection";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <StatsOverview />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 my-8">
          <TrafficInfoCards />
        </div>

        <div className="space-y-8">
          <TrafficControlMap />
          <PerformanceAnalytics />
          <SystemCapabilities />
          <HackathonSection />
        </div>
      </main>
    </div>
  );
}
