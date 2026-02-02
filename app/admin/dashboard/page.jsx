"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Clock,
  Star,
  XCircle,
  Eye,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export default function DashboardHome() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    reviewed: 0,
    shortlisted: 0,
    rejected: 0,
  });
  const [recentApps, setRecentApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/applications?limit=1000");
      const data = await res.json();

      if (data.success) {
        const allApps = data.data;
        setStats({
          total: allApps.length,
          pending: allApps.filter((a) => a.status === "pending").length,
          reviewed: allApps.filter((a) => a.status === "reviewed").length,
          shortlisted: allApps.filter((a) => a.status === "shortlisted").length,
          rejected: allApps.filter((a) => a.status === "rejected").length,
        });
        setRecentApps(allApps.slice(0, 5));
      }
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-amber-100 text-amber-700";
      case "reviewed":
        return "bg-blue-100 text-blue-700";
      case "shortlisted":
        return "bg-emerald-100 text-emerald-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-brand-bright-orange animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          icon={Users}
          label="Total Applications"
          value={stats.total}
          color="bg-slate-600"
          trend="+12%"
          trendUp={true}
        />
        <StatCard
          icon={Clock}
          label="Pending Review"
          value={stats.pending}
          color="bg-amber-500"
          trend="+5"
          trendUp={true}
        />
        <StatCard
          icon={Eye}
          label="Reviewed"
          value={stats.reviewed}
          color="bg-blue-500"
        />
        <StatCard
          icon={Star}
          label="Shortlisted"
          value={stats.shortlisted}
          color="bg-emerald-500"
          trend="+3"
          trendUp={true}
        />
        <StatCard
          icon={XCircle}
          label="Rejected"
          value={stats.rejected}
          color="bg-red-500"
        />
      </div>

      {/* Quick Actions & Recent Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              href="/admin/dashboard/applications"
              className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <div className="w-10 h-10 bg-brand-bright-orange/10 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-brand-bright-orange" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900">View Applications</p>
                <p className="text-sm text-slate-500">
                  {stats.pending} pending review
                </p>
              </div>
            </Link>

            <Link
              href="/admin/dashboard/content"
              className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900">Edit Content</p>
                <p className="text-sm text-slate-500">
                  Update website sections
                </p>
              </div>
            </Link>

            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900">View Website</p>
                <p className="text-sm text-slate-500">See public site</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Applications
            </h2>
            <Link
              href="/admin/dashboard/applications"
              className="text-brand-bright-orange hover:text-orange-600 font-medium text-sm"
            >
              View All
            </Link>
          </div>

          {recentApps.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              No applications yet
            </div>
          ) : (
            <div className="space-y-3">
              {recentApps.map((app) => (
                <div
                  key={app._id}
                  className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl"
                >
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                    <span className="text-slate-600 font-bold text-sm">
                      {app.fullName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">
                      {app.fullName}
                    </p>
                    <p className="text-sm text-slate-500 truncate">
                      {app.university}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(app.status)}`}
                  >
                    {app.status}
                  </span>
                  <span className="text-sm text-slate-400">
                    {formatDate(app.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, trend, trendUp }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-slate-200 p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <div
          className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <span
            className={`flex items-center gap-1 text-xs font-medium ${
              trendUp ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {trendUp ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </motion.div>
  );
}
