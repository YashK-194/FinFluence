"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bookmark,
  TrendingUp,
  DollarSign,
  Clock,
  MoreVertical,
  Trash2,
  ExternalLink,
} from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

// Mock saved projects data
const mockSavedProjects = [
  {
    id: 1,
    title: "EcoTech Startup",
    category: "Green Technology",
    creator: "Sarah Johnson",
    savedDate: "2024-07-28",
    fundingGoal: 50000,
    currentFunding: 15000,
    daysLeft: 15,
    description:
      "Revolutionary solar panel technology that increases efficiency by 40%",
    status: "active",
  },
  {
    id: 2,
    title: "VR Fitness Platform",
    category: "Health & Fitness",
    creator: "Alex Rivera",
    savedDate: "2024-07-25",
    fundingGoal: 75000,
    currentFunding: 28000,
    daysLeft: 22,
    description:
      "Immersive VR fitness experience that makes working out addictive",
    status: "active",
  },
  {
    id: 3,
    title: "Smart Learning Assistant",
    category: "EdTech",
    creator: "Dr. Maria Lopez",
    savedDate: "2024-07-20",
    fundingGoal: 30000,
    currentFunding: 30000,
    daysLeft: 0,
    description: "AI-powered personalized tutoring for students",
    status: "funded",
  },
  {
    id: 4,
    title: "Ocean Cleanup Drone",
    category: "Environmental",
    creator: "Tom Wilson",
    savedDate: "2024-07-15",
    fundingGoal: 100000,
    currentFunding: 45000,
    daysLeft: 8,
    description: "Autonomous drones that collect plastic waste from oceans",
    status: "active",
  },
];

export default function SavedPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [savedProjects, setSavedProjects] = useState(mockSavedProjects);
  const [filter, setFilter] = useState("all"); // all, active, funded, expired
  const [showActionMenu, setShowActionMenu] = useState(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const filteredProjects = savedProjects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "active")
      return project.status === "active" && project.daysLeft > 0;
    if (filter === "funded") return project.status === "funded";
    if (filter === "expired")
      return project.daysLeft === 0 && project.status !== "funded";
    return true;
  });

  const removeFromSaved = (projectId) => {
    setSavedProjects((prev) => prev.filter((p) => p.id !== projectId));
    setShowActionMenu(null);
  };

  const getStatusColor = (project) => {
    if (project.status === "funded") return "text-green-600";
    if (project.daysLeft === 0) return "text-red-600";
    if (project.daysLeft <= 7) return "text-orange-600";
    return "text-blue-600";
  };

  const getStatusText = (project) => {
    if (project.status === "funded") return "Successfully Funded";
    if (project.daysLeft === 0) return "Campaign Ended";
    if (project.daysLeft === 1) return "1 day left";
    return `${project.daysLeft} days left`;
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

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <Bookmark className="h-6 w-6 text-purple-600" />
          <h1 className="text-xl font-bold text-gray-800">Saved Projects</h1>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-100 px-4 py-2">
        <div className="flex gap-1">
          {[
            { key: "all", label: "All", count: savedProjects.length },
            {
              key: "active",
              label: "Active",
              count: savedProjects.filter(
                (p) => p.status === "active" && p.daysLeft > 0
              ).length,
            },
            {
              key: "funded",
              label: "Funded",
              count: savedProjects.filter((p) => p.status === "funded").length,
            },
            {
              key: "expired",
              label: "Expired",
              count: savedProjects.filter(
                (p) => p.daysLeft === 0 && p.status !== "funded"
              ).length,
            },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === tab.key
                  ? "bg-purple-100 text-purple-700"
                  : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <Bookmark className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">
              {filter === "all"
                ? "No saved projects yet"
                : `No ${filter} projects`}
            </h3>
            <p className="text-gray-400 mb-6">
              {filter === "all"
                ? "Start exploring and save interesting investment opportunities"
                : `You don't have any ${filter} projects saved`}
            </p>
            {filter === "all" && (
              <button
                onClick={() => router.push("/feed")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-medium"
              >
                Explore Projects
              </button>
            )}
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 relative"
              >
                {/* Action Menu Button */}
                <button
                  onClick={() =>
                    setShowActionMenu(
                      showActionMenu === project.id ? null : project.id
                    )
                  }
                  className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full"
                >
                  <MoreVertical className="h-5 w-5 text-gray-400" />
                </button>

                {/* Action Menu */}
                {showActionMenu === project.id && (
                  <div className="absolute top-12 right-4 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]">
                    <button
                      onClick={() => {
                        // In a real app, this would open the project details
                        setShowActionMenu(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View Project
                    </button>
                    <button
                      onClick={() => removeFromSaved(project.id)}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                )}

                {/* Project Content */}
                <div className="pr-8">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                          {project.category}
                        </span>
                        <span className="text-xs text-gray-500">
                          by {project.creator}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Funding Progress - Only show for active projects */}
                  {project.status === "active" && (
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
                            width: `${Math.min(
                              (project.currentFunding / project.fundingGoal) *
                                100,
                              100
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Status and Stats */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>
                          Goal: ${project.fundingGoal.toLocaleString()}
                        </span>
                      </div>
                      <div
                        className={`flex items-center gap-1 ${getStatusColor(
                          project
                        )}`}
                      >
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">
                          {getStatusText(project)}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-gray-500">
                      Saved {new Date(project.savedDate).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    {project.status === "funded" ? (
                      <button className="w-full bg-green-100 text-green-700 py-2 rounded-lg text-sm font-medium">
                        ✓ Successfully Funded
                      </button>
                    ) : project.daysLeft === 0 ? (
                      <button className="w-full bg-gray-100 text-gray-600 py-2 rounded-lg text-sm font-medium cursor-not-allowed">
                        Campaign Ended
                      </button>
                    ) : (
                      <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-colors">
                        Invest Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNavbar />
    </div>
  );
}
