"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { TrendingUp, Users, Zap, Shield } from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/feed");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (user) {
    return null; // Will redirect to feed
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500">
      {/* Hero Section */}
      <div className="px-4 py-12">
        <div className="max-w-md mx-auto text-center text-white">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">FinFluence</h1>
            <p className="text-xl opacity-90">
              Where Influence Meets Investment
            </p>
          </div>

          {/* Hero Image Placeholder */}
          <div className="w-64 h-64 mx-auto mb-8 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center">
            <div className="text-6xl">📱</div>
          </div>

          {/* Value Proposition */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Swipe. Invest. Grow.
            </h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Discover the next big thing through short video pitches. Swipe
              right to invest, left to pass. It&apos;s that simple.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <TrendingUp className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Smart Investing</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <Users className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Social Community</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <Zap className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Quick Decisions</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <Shield className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm font-medium">Secure Platform</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-4">
            <Link
              href="/signup"
              className="w-full block bg-white text-purple-600 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>

            <Link
              href="/login"
              className="w-full block bg-white/10 backdrop-blur-sm text-white py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-colors border border-white/20"
            >
              Sign In
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-12 text-sm opacity-75">
            <p>Join thousands of influencers making smart investments</p>
          </div>
        </div>
      </div>
    </div>
  );
}
