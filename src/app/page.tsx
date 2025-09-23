"use client";

import React, { useState } from "react";

export default function Page() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-white font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-4 bg-gray-950 shadow-lg rounded-b-3xl sticky top-0 z-50">
        <h1 className="text-3xl font-bold tracking-wide">AppVerse</h1>
        <nav className="flex gap-6 text-lg">
          <button onClick={() => setActiveTab("home")} className="hover:text-pink-400 transition">Home</button>
          <button onClick={() => setActiveTab("apps")} className="hover:text-pink-400 transition">Apps</button>
          <button onClick={() => setActiveTab("features")} className="hover:text-pink-400 transition">Features</button>
          <button onClick={() => setActiveTab("pricing")} className="hover:text-pink-400 transition">Pricing</button>
          <button onClick={() => setActiveTab("about")} className="hover:text-pink-400 transition">About</button>
          <button onClick={() => setActiveTab("contact")} className="hover:text-pink-400 transition">Contact</button>
        </nav>
      </header>

      {/* Hero Section */}
      {activeTab === "home" && (
        <section className="px-12 py-20 text-center">
          <h2 className="text-5xl font-extrabold mb-6">Discover the Future of Apps</h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            AppVerse is your ultimate destination for exploring, managing, and staying updated with the world’s latest and most powerful applications.
          </p>
          <button className="mt-8 px-6 py-3 bg-pink-500 text-white font-bold rounded-full shadow-md hover:bg-pink-400 transition">Get Started</button>

          {/* Extra Sections for Length */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div>
              <h3 className="text-3xl font-bold mb-4">🚀 Next-Gen Technology</h3>
              <p className="text-lg leading-relaxed">
                Stay ahead of the curve with apps designed for performance, AI-driven insights, and innovation that powers the future.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4">🌍 Global Access</h3>
              <p className="text-lg leading-relaxed">
                Explore apps used worldwide with multi-language support, real-time updates, and a vast library of categories to choose from.
              </p>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold mb-3">Personal Productivity</h4>
              <p>Manage your tasks, calendars, and goals with apps tailored to your workflow.</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold mb-3">Entertainment Hub</h4>
              <p>Stream, play, and enjoy digital media with apps that make your free time exciting.</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold mb-3">Business Essentials</h4>
              <p>Empower your business with financial, collaboration, and analytics apps.</p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mt-24">
            <h3 className="text-4xl font-bold mb-10">What Users Say</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
                <p>“AppVerse transformed how I discover apps. It's fast, secure, and super easy to use.”</p>
                <span className="block mt-4 font-bold">— Sarah K.</span>
              </div>
              <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
                <p>“The best app library I’ve ever seen. Categories are diverse and recommendations are spot on.”</p>
                <span className="block mt-4 font-bold">— Ahmed R.</span>
              </div>
              <div className="p-6 bg-gray-800 rounded-2xl shadow-lg">
                <p>“A must-have platform for anyone looking for reliable and modern applications.”</p>
                <span className="block mt-4 font-bold">— Emily T.</span>
              </div>
            </div>
          </div>

          {/* Newsletter CTA */}
          <div className="mt-24 max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Join Our Community</h3>
            <p className="mb-6">Subscribe to get the latest app news, updates, and special offers straight to your inbox.</p>
            <form className="flex gap-4">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl text-gray-900" />
              <button type="submit" className="px-6 py-3 bg-pink-500 rounded-xl hover:bg-pink-400">Subscribe</button>
            </form>
          </div>
        </section>
      )}

      {/* Other Sections stay the same (apps, features, pricing, about, contact) */}

      {/* Footer */}
      <footer className="bg-gray-950 text-center py-6 rounded-t-3xl mt-20">
        <p>© 2025 AppVerse. All Rights Reserved.</p>
      </footer>
    </div>
  );
}