"use client";

import React, { useState } from "react";
import {
  Settings,
  User,
  Lock,
  Bell,
  Mail,
  Save,
  Loader2,
  Check,
  Eye,
  EyeOff,
} from "lucide-react";

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const handleSave = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 h-fit">
          <nav className="space-y-2">
            {[
              { id: "profile", name: "Profile", icon: User },
              { id: "security", name: "Security", icon: Lock },
              { id: "notifications", name: "Notifications", icon: Bell },
              { id: "email", name: "Email Settings", icon: Mail },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                  activeTab === tab.id
                    ? "bg-brand-bright-orange text-white"
                    : "hover:bg-slate-100 text-slate-700"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-6">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Profile Settings
                </h2>
                <p className="text-slate-500 text-sm">
                  Update your admin profile information
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Admin Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Administrator"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue="admin@betopia.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Security Settings
                </h2>
                <p className="text-slate-500 text-sm">
                  Update your password and security preferences
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Notification Settings
                </h2>
                <p className="text-slate-500 text-sm">
                  Configure how you receive notifications
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "New Applications",
                    desc: "Get notified when someone submits an application",
                  },
                  {
                    title: "Contact Messages",
                    desc: "Get notified for new contact form submissions",
                  },
                  {
                    title: "Weekly Summary",
                    desc: "Receive a weekly summary of activity",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{item.title}</p>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={idx < 2}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-bright-orange" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "email" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Email Settings
                </h2>
                <p className="text-slate-500 text-sm">
                  Configure email notifications and templates
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Notification Email
                  </label>
                  <input
                    type="email"
                    defaultValue="hr@betopia.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
                  />
                  <p className="text-xs text-slate-400">
                    All notifications will be sent to this email
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-brand-bright-orange hover:bg-orange-600 text-white rounded-xl transition-colors disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : saved ? (
                <Check className="w-5 h-5" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              <span className="font-medium">
                {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
