"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { animated, useSpring } from "@react-spring/web";
import { useDrag } from "@use-gesture/react";
import { X, Heart, TrendingUp, Users, DollarSign, Play } from "lucide-react";
import BottomNavbar from "@/components/BottomNavbar";

// Mock data for investment opportunities
const mockInvestments = [
  {
    id: 1,
    title: "EcoTech Startup",
    category: "Green Technology",
    fundingGoal: 50000,
    currentFunding: 15000,
    minInvestment: 100,
    description:
      "Revolutionary solar panel technology that increases efficiency by 40%",
    videoThumbnail: "/api/placeholder/400/600",
    creator: {
      name: "Sarah Johnson",
      followers: "125K",
      avatar: "/api/placeholder/50/50",
    },
    tags: ["Clean Energy", "Innovation", "Sustainable"],
  },
  {
    id: 2,
    title: "AI Food Delivery",
    category: "Food Tech",
    fundingGoal: 100000,
    currentFunding: 35000,
    minInvestment: 250,
    description:
      "AI-powered food delivery optimization reducing delivery times by 60%",
    videoThumbnail: "/api/placeholder/400/600",
    creator: {
      name: "Mike Chen",
      followers: "89K",
      avatar: "/api/placeholder/50/50",
    },
    tags: ["AI", "Logistics", "Food"],
  },
  {
    id: 3,
    title: "VR Fitness Platform",
    category: "Health & Fitness",
    fundingGoal: 75000,
    currentFunding: 28000,
    minInvestment: 150,
    description:
      "Immersive VR fitness experience that makes working out addictive",
    videoThumbnail: "/api/placeholder/400/600",
    creator: {
      name: "Alex Rivera",
      followers: "200K",
      avatar: "/api/placeholder/50/50",
    },
    tags: ["VR", "Fitness", "Gaming"],
  },
];

export default function FeedPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cards, setCards] = useState(mockInvestments);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const [{ x, y, rotate, scale }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
  }));

  const bind = useDrag(
    ({ active, movement: [mx, my], direction: [xDir], velocity: [vx] }) => {
      const trigger = vx > 0.2;
      const isGone = !active && (trigger || Math.abs(mx) > 100);
      const dir = xDir < 0 ? -1 : 1;

      if (isGone) {
        const decision = dir === 1 ? "invest" : "pass";
        handleDecision(decision);
      }

      api.start({
        x: isGone ? (200 + window.innerWidth) * dir : active ? mx : 0,
        y: active ? my : 0,
        rotate: active ? mx / 100 + (isGone ? dir * 10 * vx : 0) : 0,
        scale: active ? 1.1 : 1,
        immediate: active,
      });
    }
  );

  const handleDecision = (decision) => {
    console.log(`User decided to ${decision} on:`, cards[currentIndex]);

    // Move to next card
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      api.start({ x: 0, y: 0, rotate: 0, scale: 1 });
    }, 300);
  };

  const handleButtonAction = (action) => {
    const dir = action === "invest" ? 1 : -1;
    api.start({
      x: (200 + window.innerWidth) * dir,
      y: 0,
      rotate: dir * 10,
      scale: 1,
    });
    handleDecision(action);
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

  const currentCard = cards[currentIndex];

  if (currentIndex >= cards.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              You&apos;ve seen all opportunities!
            </h2>
            <p className="text-gray-600 mb-6">
              Check back later for new investment ideas
            </p>
            <button
              onClick={() => {
                setCurrentIndex(0);
                setCards([...mockInvestments]);
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold"
            >
              Start Over
            </button>
          </div>
        </div>
        <BottomNavbar />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            FinFluence
          </h1>
          <div className="text-sm text-gray-500">
            {currentIndex + 1} of {cards.length}
          </div>
        </div>
      </div>

      {/* Card Container */}
      <div className="flex-1 flex items-center justify-center p-4 relative overflow-hidden">
        <animated.div
          {...bind()}
          style={{
            x,
            y,
            rotate,
            scale,
            touchAction: "none",
          }}
          className="relative w-full max-w-sm h-[600px] cursor-grab active:cursor-grabbing"
        >
          {/* Investment Card */}
          <div className="w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Video Thumbnail */}
            <div className="relative h-80 bg-gradient-to-br from-purple-400 to-pink-400">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                  <Play className="h-8 w-8 text-white fill-current" />
                </div>
              </div>

              {/* Creator Info Overlay */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                  <span className="text-white text-sm font-medium">
                    {currentCard.creator.name}
                  </span>
                </div>
                <div className="bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-white text-sm">
                    {currentCard.creator.followers}
                  </span>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                  {currentCard.category}
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {currentCard.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {currentCard.description}
                </p>
              </div>

              {/* Funding Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Funding Progress</span>
                  <span className="font-semibold text-gray-800">
                    ${currentCard.currentFunding.toLocaleString()} / $
                    {currentCard.fundingGoal.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                    style={{
                      width: `${
                        (currentCard.currentFunding / currentCard.fundingGoal) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Investment Details */}
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-1 text-gray-600">
                  <DollarSign className="h-4 w-4" />
                  <span>Min: ${currentCard.minInvestment}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>ROI Potential: High</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {currentCard.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </animated.div>

        {/* Swipe Indicators */}
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2 opacity-30">
          <div className="bg-red-500 text-white p-4 rounded-full">
            <X className="h-8 w-8" />
          </div>
          <p className="text-center text-red-500 font-bold mt-2 text-sm">
            PASS
          </p>
        </div>

        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 opacity-30">
          <div className="bg-green-500 text-white p-4 rounded-full">
            <Heart className="h-8 w-8" />
          </div>
          <p className="text-center text-green-500 font-bold mt-2 text-sm">
            INVEST
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white border-t border-gray-100 p-6">
        <div className="flex justify-center gap-8">
          <button
            onClick={() => handleButtonAction("pass")}
            className="bg-red-500 hover:bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center transition-colors shadow-lg"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={() => handleButtonAction("invest")}
            className="bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center transition-colors shadow-lg"
          >
            <Heart className="h-8 w-8" />
          </button>
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
}
