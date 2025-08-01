"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  Flame,
  Star,
} from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

// Mock trending data
const trendingData = {
  hotProjects: [
    {
      id: 1,
      title: "AI-Powered Health Monitor",
      category: "HealthTech",
      fundingGoal: 200000,
      currentFunding: 180000,
      backers: 340,
      daysLeft: 5,
      creator: "Dr. Lisa Wang",
      description:
        "Wearable device that predicts health issues before symptoms appear",
      trend: "+45%",
    },
    {
      id: 2,
      title: "Sustainable Food Packaging",
      category: "GreenTech",
      fundingGoal: 75000,
      currentFunding: 65000,
      backers: 180,
      daysLeft: 12,
      creator: "Mark Thompson",
      description: "Biodegradable packaging that dissolves in water",
      trend: "+38%",
    },
    {
      id: 3,
      title: "Virtual Study Rooms",
      category: "EdTech",
      fundingGoal: 50000,
      currentFunding: 42000,
      backers: 290,
      daysLeft: 8,
      creator: "Sarah Chen",
      description: "VR platform for collaborative online learning",
      trend: "+52%",
    },
  ],
  topCategories: [
    { name: "HealthTech", growth: "+42%", projects: 28, color: "bg-red-500" },
    { name: "GreenTech", growth: "+38%", projects: 35, color: "bg-green-500" },
    { name: "EdTech", growth: "+35%", projects: 22, color: "bg-blue-500" },
    { name: "FinTech", growth: "+29%", projects: 41, color: "bg-purple-500" },
    { name: "FoodTech", growth: "+25%", projects: 19, color: "bg-orange-500" },
  ],
  topInfluencers: [
    {
      name: "Tech Reviewer Mike",
      followers: "2.3M",
      invested: "$45K",
      roi: "+180%",
    },
    {
      name: "Startup Sarah",
      followers: "1.8M",
      invested: "$38K",
      roi: "+150%",
    },
    {
      name: "Innovation Alex",
      followers: "1.2M",
      invested: "$52K",
      roi: "+165%",
    },
  ],
};

export default function TrendingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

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

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <Flame className="h-6 w-6 text-orange-500" />
          <h1 className="text-xl font-bold text-gray-800">Trending</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Hot Projects Section */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-red-500" />
            <h2 className="text-lg font-semibold text-gray-800">
              🔥 Hot Projects
            </h2>
          </div>

          <div className="space-y-4">
            {trendingData.hotProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                        {project.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        by {project.creator}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-full">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs font-semibold text-green-600">
                      {project.trend}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">
                      ${project.currentFunding.toLocaleString()} raised
                    </span>
                    <span className="font-semibold text-gray-800">
                      {Math.round(
                        (project.currentFunding / project.fundingGoal) * 100
                      )}
                      %
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                      style={{
                        width: `${
                          (project.currentFunding / project.fundingGoal) * 100
                        }%`,
                      }}
                    ></div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{project.backers} backers</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{project.daysLeft} days left</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <span>Goal: ${project.fundingGoal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Categories */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-5 w-5 text-yellow-500" />
            <h2 className="text-lg font-semibold text-gray-800">
              Top Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {trendingData.topCategories.map((category, index) => (
              <div
                key={category.name}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full ${category.color}`}
                    ></div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {category.projects} active projects
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      <span className="font-semibold text-sm">
                        {category.growth}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">this week</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Influencers */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-800">
              Top Investors
            </h2>
          </div>

          <div className="space-y-3">
            {trendingData.topInfluencers.map((influencer, index) => (
              <div
                key={influencer.name}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {influencer.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {influencer.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {influencer.followers} followers
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">
                      {influencer.invested}
                    </p>
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingUp className="h-3 w-3" />
                      <span className="text-xs font-semibold">
                        {influencer.roi} ROI
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
}
