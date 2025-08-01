"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Settings,
  LogOut,
  TrendingUp,
  DollarSign,
  Eye,
  Heart,
} from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

export default function ProfilePage() {
  const { user, signOut, loading } = useAuth();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    await signOut();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Mock user stats - in a real app, these would come from your database
  const userStats = {
    totalInvestments: 12,
    totalInvested: 5750,
    averageInvestment: 479,
    successfulInvestments: 8,
    pendingInvestments: 4,
    followers: 1250,
    following: 890,
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Profile</h1>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Settings className="h-6 w-6 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="bg-white p-6 border-b border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            {/* Avatar */}
            <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {user.displayName?.charAt(0)?.toUpperCase() || "U"}
              </span>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800">
                {user.displayName || "User"}
              </h2>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-500">
                  <strong>{userStats.followers.toLocaleString()}</strong>{" "}
                  followers
                </span>
                <span className="text-sm text-gray-500">
                  <strong>{userStats.following.toLocaleString()}</strong>{" "}
                  following
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <p className="text-gray-700 text-sm">
            🚀 Tech enthusiast | 💡 Early-stage investor | 📱 Content creator
            focused on innovative startups and emerging technologies.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="p-4 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Investment Overview
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">Total Invested</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                ${userStats.totalInvested.toLocaleString()}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-blue-500" />
                <span className="text-sm text-gray-600">Investments</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {userStats.totalInvestments}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span className="text-sm text-gray-600">Successful</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {userStats.successfulInvestments}
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="h-5 w-5 text-purple-500" />
                <span className="text-sm text-gray-600">Pending</span>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {userStats.pendingInvestments}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Recent Activity
          </h3>

          <div className="space-y-3">
            {[
              {
                type: "investment",
                title: "Invested in EcoTech Startup",
                amount: "$500",
                time: "2 hours ago",
                status: "completed",
              },
              {
                type: "investment",
                title: "Invested in VR Fitness Platform",
                amount: "$250",
                time: "1 day ago",
                status: "pending",
              },
              {
                type: "follow",
                title: "Started following @tech_investor",
                time: "2 days ago",
                status: "completed",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                  {activity.amount && (
                    <span className="text-sm font-semibold text-green-600">
                      {activity.amount}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings Options */}
        <div className="p-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
              <span className="text-gray-800">Edit Profile</span>
              <span className="text-gray-400">›</span>
            </button>

            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between border-t border-gray-100">
              <span className="text-gray-800">Investment History</span>
              <span className="text-gray-400">›</span>
            </button>

            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between border-t border-gray-100">
              <span className="text-gray-800">Privacy Settings</span>
              <span className="text-gray-400">›</span>
            </button>

            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between border-t border-gray-100">
              <span className="text-gray-800">Help & Support</span>
              <span className="text-gray-400">›</span>
            </button>

            <button
              onClick={handleSignOut}
              disabled={isLoggingOut}
              className="w-full p-4 text-left hover:bg-red-50 flex items-center justify-between border-t border-gray-100 text-red-600 disabled:opacity-50"
            >
              <div className="flex items-center gap-2">
                <LogOut className="h-5 w-5" />
                <span>{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
}
