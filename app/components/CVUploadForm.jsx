'use client';

import React, { useState } from 'react';
import { UploadCloud, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

const CVUploadForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    university: '',
    degree: '',
    cv: null,
  });

  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, success, error

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf') {
        setFormData({ ...formData, cv: file });
        setFileName(file.name);
      } else {
        alert('Please upload a PDF file only.');
      }
    }
  };

  const handleChange = (e) => {
    if (e.target.name === 'cv') {
      const file = e.target.files[0];
      if (file && file.type === 'application/pdf') {
        setFormData({ ...formData, cv: file });
        setFileName(file.name);
      } else {
        alert('Please upload a PDF file only.');
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStatus('success');
      // Reset form after a delay if needed
    }, 2000);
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
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-red/10 text-brand-red font-bold text-xs uppercase tracking-widest mb-6">
              Application Portal
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
              Submit Your <span className="text-brand-red">Application</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
              Ready to launch your career? Fill out the form below and upload your CV to join the next batch of future tech leaders.
            </p>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            {status === 'success' ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Application Submitted!</h3>
                <p className="text-slate-500">Thank you for applying. We will review your application and get back to you soon.</p>
                <button
                  onClick={() => { setStatus('idle'); setFormData({ fullName: '', email: '', phone: '', university: '', degree: '', cv: null }); setFileName(''); }}
                  className="mt-8 text-brand-red font-bold hover:underline"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +880 1XXX XXXXXX"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>

                  {/* University */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">University</label>
                    <input
                      required
                      type="text"
                      name="university"
                      value={formData.university}
                      onChange={handleChange}
                      placeholder="e.g. Dhaka University"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Degree */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Degree / Major</label>
                  <input
                    required
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    placeholder="e.g. BSc in Computer Science and Engineering"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                  />
                </div>

                {/* CV Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Upload CV (PDF Only)</label>
                  <div
                    className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${dragActive ? 'border-brand-red bg-brand-red/5' : 'border-slate-300 hover:border-brand-red/50 hover:bg-slate-50'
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
                        <p className="text-sm text-slate-500 mt-1">Click or drag to replace</p>
                      </div>
                    ) : (
                      <>
                        <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center mb-3">
                          <UploadCloud size={24} />
                        </div>
                        <p className="font-bold text-slate-900">Click to upload or drag and drop</p>
                        <p className="text-sm text-slate-500 mt-1">Maximum file size 5MB</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 rounded-xl bg-brand-red text-white font-bold text-lg shadow-xl shadow-brand-red/20 hover:shadow-brand-red/40 hover:bg-red-600 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  {loading ? (
                    'Submitting...'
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
