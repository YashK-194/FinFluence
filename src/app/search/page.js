"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Filter, TrendingUp, Users, DollarSign, X } from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

// Mock search data
const mockProjects = [
  {
    id: 1,
    title: "AI-Powered Trading Bot",
    category: "FinTech",
    creator: "John Doe",
    followers: "45K",
    fundingGoal: 100000,
    currentFunding: 67000,
    description: "Automated trading system using machine learning algorithms",
    tags: ["AI", "Trading", "Finance"],
  },
  {
    id: 2,
    title: "Eco-Friendly Water Bottles",
    category: "GreenTech",
    creator: "Emma Green",
    followers: "23K",
    fundingGoal: 25000,
    currentFunding: 18500,
    description: "Biodegradable water bottles made from plant-based materials",
    tags: ["Sustainable", "Environment", "Consumer"],
  },
  {
    id: 3,
    title: "Virtual Reality Meditation",
    category: "HealthTech",
    creator: "Mike Johnson",
    followers: "78K",
    fundingGoal: 80000,
    currentFunding: 52000,
    description: "Immersive VR experiences for meditation and mindfulness",
    tags: ["VR", "Wellness", "Mental Health"],
  },
  {
    id: 4,
    title: "Smart Home Security System",
    category: "IoT",
    creator: "Sarah Kim",
    followers: "92K",
    fundingGoal: 150000,
    currentFunding: 89000,
    description: "AI-powered home security with facial recognition",
    tags: ["IoT", "Security", "Smart Home"],
  },
];

const categories = [
  "All",
  "FinTech",
  "GreenTech",
  "HealthTech",
  "EdTech",
  "IoT",
  "FoodTech",
];

export default function SearchPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [filteredProjects, setFilteredProjects] = useState(mockProjects);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    // Filter projects based on search query and category
    let filtered = mockProjects;

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (project) =>
          project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          project.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (project) => project.category === selectedCategory
      );
    }

    setFilteredProjects(filtered);
  }, [searchQuery, selectedCategory]);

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
      {/* Header with Search */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search projects, creators, or ideas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-black placeholder-gray-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 rounded-xl border transition-colors ${
              showFilters
                ? "bg-purple-100 border-purple-300 text-purple-700"
                : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Filter className="h-5 w-5" />
          </button>
        </div>

        {/* Category Filters */}
        {showFilters && (
          <div className="border-t border-gray-100 pt-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Search Results */}
        <div className="p-4">
          {searchQuery && (
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                {filteredProjects.length} results for &quot;{searchQuery}&quot;
                {selectedCategory !== "All" && ` in ${selectedCategory}`}
              </p>
            </div>
          )}

          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-500 mb-2">
                No results found
              </h3>
              <p className="text-gray-400">
                Try adjusting your search terms or filters
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
                >
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {project.description}
                      </p>

                      {/* Creator Info */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {project.creator.charAt(0)}
                          </span>
                        </div>
                        <span className="text-sm text-gray-700 font-medium">
                          {project.creator}
                        </span>
                        <span className="text-xs text-gray-500">
                          • {project.followers} followers
                        </span>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                          {project.category}
                        </span>
                        {project.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Funding Progress */}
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

                  {/* Stats */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>
                          Goal: ${project.fundingGoal.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        <span>+12% this week</span>
                      </div>
                    </div>

                    <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Popular Searches */}
        {!searchQuery && (
          <div className="p-4 border-t border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Popular Searches
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "AI",
                "Sustainable",
                "Healthcare",
                "Education",
                "IoT",
                "Finance",
                "Food Tech",
              ].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="bg-gray-100 text-gray-700 px-3 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNavbar />
    </div>
  );
}
