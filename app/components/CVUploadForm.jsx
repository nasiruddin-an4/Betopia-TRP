"use client";

import React, { useState } from "react";
import {
  UploadCloud,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

const CVUploadForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    university: "",
    degree: "",
    cv: null,
  });

  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle"); // idle, success, error
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Honeypot fields for spam protection (should remain empty)
  const [honeypot, setHoneypot] = useState("");
  const [website, setWebsite] = useState("");

  const degreeOptions = [
    {
      category: "Engineering & Tech Degrees",
      options: [
        "BSc in Computer Science and Engineering",
        "BSc in Software Engineering",
        "BSc in Electrical and Electronic Engineering",
        "BSc in Information Technology",
        "BSc in Computer Science",
        "BSc in Data Science",
        "Other Engineering Degree",
      ],
    },
    {
      category: "Other Degrees",
      options: [
        "BBA / MBA",
        "BSc in Mathematics / Physics",
        "Social Sciences",
        "Other (Non-Technical)",
      ],
    },
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];

      if (file.type !== "application/pdf") {
        Swal.fire({
          icon: "error",
          title: "Invalid File",
          text: "Please upload a PDF file only.",
        });
        return;
      }

      if (file.size > 3 * 1024 * 1024) {
        Swal.fire({
          icon: "error",
          title: "File Too Large",
          text: "File size must be less than 3MB.",
        });
        return;
      }

      setFormData({ ...formData, cv: file });
      setFileName(file.name);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "cv") {
      const file = e.target.files[0];
      if (file) {
        if (file.type !== "application/pdf") {
          Swal.fire({
            icon: "error",
            title: "Invalid File",
            text: "Please upload a PDF file only.",
          });
          e.target.value = null; // Reset input
          return;
        }

        if (file.size > 3 * 1024 * 1024) {
          Swal.fire({
            icon: "error",
            title: "File Too Large",
            text: "File size must be less than 3MB.",
          });
          e.target.value = null; // Reset input
          return;
        }

        setFormData({ ...formData, cv: file });
        setFileName(file.name);
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const submitData = new FormData();
      submitData.append("fullName", formData.fullName);
      submitData.append("email", formData.email);
      submitData.append("phone", formData.phone);
      submitData.append("university", formData.university);
      submitData.append("degree", formData.degree);
      submitData.append("cv", formData.cv);

      // Honeypot fields (for spam detection on server)
      submitData.append("_honeypot", honeypot);
      submitData.append("_website", website);

      const res = await fetch("/api/applications", {
        method: "POST",
        body: submitData,
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: data.message || "Failed to submit application",
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An error occurred. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="apply">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
              Submit Your{" "}
              <span className="text-brand-bright-orange">Application</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
              Ready to launch your career? Fill out the form below and upload
              your CV to join the next batch of future tech leaders.
            </p>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-100">
            {status === "success" ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Application Submitted!
                </h3>
                <p className="text-slate-500">
                  Thank you for applying. We will review your application and
                  get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      university: "",
                      degree: "",
                      cv: null,
                    });
                    setFileName("");
                  }}
                  className="mt-8 text-brand-red font-bold hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Honeypot Fields - Hidden from users, visible to bots */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="_honeypot">Leave this empty</label>
                  <input
                    type="text"
                    id="_honeypot"
                    name="_honeypot"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <label htmlFor="_website">Website</label>
                  <input
                    type="text"
                    id="_website"
                    name="_website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>

                  {/* University */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      University
                    </label>
                    <input
                      required
                      type="text"
                      name="university"
                      value={formData.university}
                      onChange={handleChange}
                      placeholder="Enter your university name"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Custom Degree Selection */}
                <div className="space-y-2 relative">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Degree / Major
                  </label>

                  {/* Dropdown Trigger */}
                  <div
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-full px-5 py-4 bg-slate-50 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                      isDropdownOpen
                        ? "border-brand-red ring-4 ring-brand-red/5"
                        : "border-slate-200"
                    }`}
                  >
                    <span
                      className={`${formData.degree ? "text-slate-900 font-medium" : "text-slate-400"}`}
                    >
                      {formData.degree || "Select your degree"}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-slate-400 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </div>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <>
                        {/* Backdrop to close */}
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setIsDropdownOpen(false)}
                        />

                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-[400px] overflow-y-auto"
                        >
                          {degreeOptions.map((group, groupIdx) => (
                            <div key={groupIdx} className="p-2">
                              <div className="px-4 py-2 text-xs font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 rounded-lg mb-1">
                                {group.category}
                              </div>
                              {group.options.map((option, idx) => (
                                <div
                                  key={idx}
                                  onClick={() => {
                                    setFormData({
                                      ...formData,
                                      degree: option,
                                    });
                                    setIsDropdownOpen(false);
                                  }}
                                  className={`px-4 py-3 rounded-xl text-slate-700 font-medium cursor-pointer transition-colors ${
                                    formData.degree === option
                                      ? "bg-brand-red/5 text-brand-red"
                                      : "hover:bg-slate-50"
                                  }`}
                                >
                                  {option}
                                </div>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* CV Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Upload CV (PDF Only)
                  </label>
                  <div
                    className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                      dragActive
                        ? "border-brand-red bg-brand-red/5"
                        : "border-slate-300 hover:border-brand-red/50 hover:bg-slate-50"
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      name="cv"
                      accept=".pdf"
                      onChange={handleChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />

                    {fileName ? (
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-3">
                          <CheckCircle size={24} />
                        </div>
                        <p className="font-bold text-slate-900">{fileName}</p>
                        <p className="text-sm text-slate-500 mt-1">
                          Click or drag to replace
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center mb-3">
                          <UploadCloud size={24} />
                        </div>
                        <p className="font-bold text-slate-900">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                          Maximum file size 3MB
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 rounded-xl bg-brand-bright-orange text-white font-bold text-lg hover:bg-red-600 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Application <Sparkles size={20} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CVUploadForm;
