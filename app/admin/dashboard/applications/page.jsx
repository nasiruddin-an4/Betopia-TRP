"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  ExternalLink,
  Save,
  FileText,
  RefreshCw,
  Download,
} from "lucide-react";
import Swal from "sweetalert2";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "all",
    search: "",
  });
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
  });
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [pdfPreview, setPdfPreview] = useState({
    show: false,
    url: "",
    name: "",
  });

  useEffect(() => {
    fetchApplications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.degree, pagination.page]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: "10",
        ...(filters.status !== "all" && { status: filters.status }),
        ...(filters.degree && { degree: filters.degree }),
        ...(filters.search && { search: filters.search }),
      });

      const res = await fetch(`/api/applications?${params}`);
      const data = await res.json();

      if (data.success) {
        setApplications(data.data);
        setPagination(data.pagination);
      }
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 1 });
    fetchApplications();
  };

  const updateApplication = async (id, updates) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (data.success) {
        fetchApplications();
        if (selectedApp && selectedApp._id === id) {
          setSelectedApp({ ...selectedApp, ...updates });
        }
      }
    } catch (err) {
      console.error("Failed to update application:", err);
    } finally {
      setUpdating(false);
    }
  };

  const deleteApplication = async (id) => {
    const result = await Swal.fire({
      title: "Delete Application?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    setDeleting(id);
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        fetchApplications();
        if (selectedApp && selectedApp._id === id) {
          setShowModal(false);
          setSelectedApp(null);
        }
        Swal.fire("Deleted!", "Application has been deleted.", "success");
      }
    } catch (err) {
      console.error("Failed to delete application:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to delete application",
      });
    } finally {
      setDeleting(null);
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
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Degree options for filter
  const degreeOptions = [
    "All Degrees",
    "BSc in Computer Science and Engineering",
    "BSc in Software Engineering",
    "BSc in Electrical and Electronic Engineering",
    "BSc in Information Technology",
    "BSc in Computer Science",
    "BSc in Data Science",
    "Other Engineering Degree",
    "BBA / MBA",
    "BSc in Mathematics / Physics",
    "Social Sciences",
    "Other (Non-Technical)",
  ];

  // Export to CSV function
  const exportToCSV = () => {
    // Create CSV header
    const headers = [
      "Full Name",
      "Email",
      "Phone",
      "University",
      "Degree",
      "Status",
      "Applied Date",
      "CV URL",
    ];

    // Create CSV rows
    const rows = applications.map((app) => [
      app.fullName,
      app.email,
      app.phone,
      app.university,
      app.degree,
      app.status,
      formatDate(app.createdAt),
      app.cvUrl,
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell || ""}"`).join(",")),
    ].join("\n");

    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `applications_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
        {/* Search Bar - Full width on all screens */}
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email, or university..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
          />
        </form>

        {/* Filter Controls Row */}
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Status Filters */}
          <div className="flex gap-2 flex-wrap">
            {["all", "pending", "reviewed", "shortlisted", "rejected"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => {
                    setFilters({ ...filters, status });
                    setPagination({ ...pagination, page: 1 });
                  }}
                  className={`px-3 py-2 rounded-xl font-medium text-xs sm:text-sm capitalize transition-all ${
                    filters.status === status
                      ? "bg-brand-bright-orange text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {status}
                </button>
              ),
            )}
          </div>

          {/* Degree Filter, Export, Refresh - Row on larger screens */}
          <div className="flex flex-wrap gap-2 lg:ml-auto">
            {/* Degree Filter */}
            <select
              value={filters.degree || "All Degrees"}
              onChange={(e) => {
                setFilters({
                  ...filters,
                  degree:
                    e.target.value === "All Degrees" ? "" : e.target.value,
                });
                setPagination({ ...pagination, page: 1 });
                fetchApplications();
              }}
              className="flex-1 min-w-[180px] px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 focus:outline-none focus:border-brand-bright-orange"
            >
              {degreeOptions.map((degree) => (
                <option key={degree} value={degree}>
                  {degree}
                </option>
              ))}
            </select>

            {/* Export CSV Button */}
            <button
              onClick={exportToCSV}
              disabled={applications.length === 0}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium text-sm transition-colors disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span> CSV
            </button>

            {/* Refresh Button */}
            <button
              onClick={fetchApplications}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-brand-bright-orange animate-spin" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Applicant
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      University
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Degree
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Status
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                      Date
                    </th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-slate-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {applications.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-12 text-center text-slate-500"
                      >
                        No applications found
                      </td>
                    </tr>
                  ) : (
                    applications.map((app) => (
                      <tr
                        key={app._id}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-slate-900">
                              {app.fullName}
                            </p>
                            <p className="text-sm text-slate-500">
                              {app.email}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {app.university}
                        </td>
                        <td className="px-6 py-4 text-slate-600 text-sm">
                          {app.degree}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(app.status)}`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500 text-sm">
                          {formatDate(app.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() =>
                                setPdfPreview({
                                  show: true,
                                  url: app.cvUrl,
                                  name: app.fullName,
                                })
                              }
                              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                              title="Preview CV"
                            >
                              <FileText className="w-4 h-4 text-slate-600" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedApp(app);
                                setShowModal(true);
                              }}
                              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4 text-slate-600" />
                            </button>
                            <button
                              onClick={() => deleteApplication(app._id)}
                              disabled={deleting === app._id}
                              className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              {deleting === app._id ? (
                                <Loader2 className="w-4 h-4 text-red-600 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4 text-red-600" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                <p className="text-sm text-slate-600">
                  Page {pagination.page} of {pagination.pages} (
                  {pagination.total} total)
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page - 1,
                      })
                    }
                    disabled={pagination.page === 1}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page + 1,
                      })
                    }
                    disabled={pagination.page === pagination.pages}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Application Detail Modal */}
      <AnimatePresence>
        {showModal && selectedApp && (
          <ApplicationModal
            app={selectedApp}
            onClose={() => {
              setShowModal(false);
              setSelectedApp(null);
            }}
            onUpdate={updateApplication}
            onDelete={deleteApplication}
            updating={updating}
            deleting={deleting}
            getStatusColor={getStatusColor}
            formatDate={formatDate}
          />
        )}
      </AnimatePresence>

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {pdfPreview.show && (
          <PDFPreviewModal
            url={pdfPreview.url}
            name={pdfPreview.name}
            onClose={() => setPdfPreview({ show: false, url: "", name: "" })}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ApplicationModal({
  app,
  onClose,
  onUpdate,
  onDelete,
  updating,
  deleting,
  getStatusColor,
  formatDate,
}) {
  const [notes, setNotes] = useState(app.notes || "");
  const [status, setStatus] = useState(app.status);

  const handleSave = () => {
    onUpdate(app._id, { status, notes });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-3xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{app.fullName}</h2>
            <p className="text-slate-500">{app.email}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Phone</p>
              <p className="font-medium text-slate-900">{app.phone}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">University</p>
              <p className="font-medium text-slate-900">{app.university}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Degree</p>
              <p className="font-medium text-slate-900">{app.degree}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-sm text-slate-500 mb-1">Applied On</p>
              <p className="font-medium text-slate-900">
                {formatDate(app.createdAt)}
              </p>
            </div>
          </div>

          {/* CV Link */}
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">
              CV / Resume
            </p>
            <a
              href={app.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-4 transition-colors"
            >
              <FileText className="w-6 h-6 text-brand-bright-orange" />
              <span className="font-medium text-slate-900">View CV</span>
              <ExternalLink className="w-4 h-4 text-slate-400 ml-auto" />
            </a>
          </div>

          {/* Status Update */}
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">
              Application Status
            </p>
            <div className="flex gap-2 flex-wrap">
              {["pending", "reviewed", "shortlisted", "rejected"].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-4 py-2 rounded-xl font-medium text-sm capitalize transition-all ${
                    status === s
                      ? getStatusColor(s)
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">
              Admin Notes
            </p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this applicant..."
              rows={4}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => onDelete(app._id)}
            disabled={deleting === app._id}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl font-medium transition-colors"
          >
            {deleting === app._id ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Trash2 className="w-5 h-5" />
            )}
            Delete
          </button>
          <button
            onClick={handleSave}
            disabled={updating}
            className="flex items-center gap-2 px-6 py-3 bg-brand-bright-orange hover:bg-orange-600 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
          >
            {updating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            Save Changes
          </button>
        </div>
      </motion.div>
    </>
  );
}

// PDF Preview Modal using Google Docs Viewer
function PDFPreviewModal({ url, name, onClose }) {
  // Encode URL for Google Docs Viewer
  const viewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[85vh] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg font-bold text-slate-900">CV Preview</h2>
            <p className="text-sm text-slate-500">{name}</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={url}
              download
              className="flex items-center gap-2 px-4 py-2 bg-brand-bright-orange hover:bg-orange-600 text-white rounded-xl font-medium transition-colors text-sm"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 bg-slate-100 p-4">
          <iframe
            src={viewerUrl}
            className="w-full h-full rounded-xl border-0"
            title="PDF Preview"
          />
        </div>
      </motion.div>
    </>
  );
}
