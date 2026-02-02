"use client";

import React, { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import {
  Save,
  Loader2,
  Check,
  RotateCcw,
  Plus,
  Trash2,
  GripVertical,
  Upload,
  X,
} from "lucide-react";
import Swal from "sweetalert2";

export default function ContentEditorPage({ params }) {
  const { section } = use(params);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchContent();
  }, [section]);

  const fetchContent = async () => {
    try {
      const res = await fetch(`/api/content/${section}`);
      const data = await res.json();
      if (data.success) {
        setContent(data.data);
      } else {
        setError("Failed to load content");
      }
    } catch (err) {
      setError("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/content/${section}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: content }),
      });
      const data = await res.json();
      if (data.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } else {
        setError(data.error || "Failed to save");
      }
    } catch (err) {
      setError("Failed to save content");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to reset this section to default content?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff5e14", // brand-bright-orange
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, reset it!",
    });

    if (!result.isConfirmed) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/content/${section}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setContent(data.data);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
        Swal.fire("Reset!", "Content has been reset to defaults.", "success");
      }
    } catch (err) {
      setError("Failed to reset");
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to reset content",
      });
    } finally {
      setSaving(false);
    }
  };

  const updateField = (path, value) => {
    setContent((prev) => {
      const newContent = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let obj = newContent;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return newContent;
    });
  };

  const addItem = (arrayPath, newItem) => {
    setContent((prev) => {
      const newContent = JSON.parse(JSON.stringify(prev));
      const keys = arrayPath.split(".");
      let arr = newContent;
      for (const key of keys) {
        arr = arr[key];
      }
      arr.push(newItem);
      return newContent;
    });
  };

  const removeItem = (arrayPath, index) => {
    setContent((prev) => {
      const newContent = JSON.parse(JSON.stringify(prev));
      const keys = arrayPath.split(".");
      let arr = newContent;
      for (const key of keys) {
        arr = arr[key];
      }
      arr.splice(index, 1);
      return newContent;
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Edit Content</h2>
          <p className="text-sm text-slate-500">
            Changes will be reflected on the public website
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleReset}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">Reset</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-brand-bright-orange hover:bg-orange-600 text-white rounded-xl transition-colors disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <Check className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">
              {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
            </span>
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600">
          {error}
        </div>
      )}

      {/* Content Editor based on section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        {!content ? (
          <div className="text-center py-8 text-slate-500">
            No content available. Click Reset to load default content.
          </div>
        ) : (
          <>
            {section === "hero" && (
              <HeroEditor
                content={content}
                updateField={updateField}
                addItem={addItem}
                removeItem={removeItem}
              />
            )}
            {section === "benefits" && (
              <BenefitsEditor
                content={content}
                updateField={updateField}
                addItem={addItem}
                removeItem={removeItem}
              />
            )}
            {section === "criteria" && (
              <CriteriaEditor
                content={content}
                updateField={updateField}
                addItem={addItem}
                removeItem={removeItem}
              />
            )}
            {section === "howItWorks" && (
              <HowItWorksEditor
                content={content}
                updateField={updateField}
                addItem={addItem}
                removeItem={removeItem}
              />
            )}
            {section === "culture" && (
              <CultureEditor
                content={content}
                updateField={updateField}
                addItem={addItem}
                removeItem={removeItem}
              />
            )}
            {section === "logoMarquee" && (
              <LogoMarqueeEditor
                content={content}
                updateField={updateField}
                addItem={addItem}
                removeItem={removeItem}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

// Input component
function Input({ label, value, onChange, placeholder, multiline = false }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      {multiline ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all resize-none"
        />
      ) : (
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-bright-orange focus:ring-2 focus:ring-brand-bright-orange/20 transition-all"
        />
      )}
    </div>
  );
}

// Hero Editor
function HeroEditor({ content, updateField, addItem, removeItem }) {
  return (
    <div className="space-y-6">
      <Input
        label="Badge Text"
        value={content.badge}
        onChange={(v) => updateField("badge", v)}
        placeholder="Leading Tech Recruitment Program"
      />
      <Input
        label="Main Title"
        value={content.title}
        onChange={(v) => updateField("title", v)}
        placeholder="Your headline here..."
        multiline
      />
      <Input
        label="Subtitle"
        value={content.subtitle}
        onChange={(v) => updateField("subtitle", v)}
        placeholder="Description text..."
        multiline
      />
      <Input
        label="CTA Button Text"
        value={content.ctaText}
        onChange={(v) => updateField("ctaText", v)}
        placeholder="Apply Now"
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Stats</label>
          <button
            onClick={() => addItem("stats", { value: "0", label: "New Stat" })}
            className="text-brand-bright-orange text-sm font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Stat
          </button>
        </div>
        {content.stats?.map((stat, idx) => (
          <div
            key={idx}
            className="flex gap-3 items-start bg-slate-50 p-4 rounded-xl"
          >
            <div className="flex-1 grid grid-cols-2 gap-3">
              <input
                type="text"
                value={stat.value}
                onChange={(e) =>
                  updateField(`stats.${idx}.value`, e.target.value)
                }
                placeholder="500+"
                className="px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
              <input
                type="text"
                value={stat.label}
                onChange={(e) =>
                  updateField(`stats.${idx}.label`, e.target.value)
                }
                placeholder="Candidates"
                className="px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
            </div>
            <button
              onClick={() => removeItem("stats", idx)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Benefits Editor
function BenefitsEditor({ content, updateField, addItem, removeItem }) {
  const icons = [
    "Briefcase",
    "Clock",
    "Heart",
    "TrendingUp",
    "Users",
    "Award",
    "Shield",
    "Star",
  ];

  return (
    <div className="space-y-6">
      <Input
        label="Section Title"
        value={content.title}
        onChange={(v) => updateField("title", v)}
      />
      <Input
        label="Subtitle"
        value={content.subtitle}
        onChange={(v) => updateField("subtitle", v)}
        multiline
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Benefits</label>
          <button
            onClick={() =>
              addItem("items", {
                icon: "Star",
                title: "New Benefit",
                description: "",
              })
            }
            className="text-brand-bright-orange text-sm font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Benefit
          </button>
        </div>
        {content.items?.map((item, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-xl space-y-3">
            <div className="flex items-center gap-3">
              <GripVertical className="w-4 h-4 text-slate-400" />
              <select
                value={item.icon}
                onChange={(e) =>
                  updateField(`items.${idx}.icon`, e.target.value)
                }
                className="px-3 py-2 bg-white border border-slate-200 rounded-lg"
              >
                {icons.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={item.title}
                onChange={(e) =>
                  updateField(`items.${idx}.title`, e.target.value)
                }
                placeholder="Benefit title"
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
              <button
                onClick={() => removeItem("items", idx)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              value={item.description}
              onChange={(e) =>
                updateField(`items.${idx}.description`, e.target.value)
              }
              placeholder="Description..."
              rows={2}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg resize-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Criteria Editor
function CriteriaEditor({ content, updateField, addItem, removeItem }) {
  return (
    <div className="space-y-6">
      <Input
        label="Section Title"
        value={content.title}
        onChange={(v) => updateField("title", v)}
      />
      <Input
        label="Subtitle"
        value={content.subtitle}
        onChange={(v) => updateField("subtitle", v)}
        multiline
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">
            Criteria Items
          </label>
          <button
            onClick={() =>
              addItem("items", { title: "New Criteria", description: "" })
            }
            className="text-brand-bright-orange text-sm font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Criteria
          </button>
        </div>
        {content.items?.map((item, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-xl space-y-3">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={item.title}
                onChange={(e) =>
                  updateField(`items.${idx}.title`, e.target.value)
                }
                placeholder="Criteria title"
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
              <button
                onClick={() => removeItem("items", idx)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              value={item.description}
              onChange={(e) =>
                updateField(`items.${idx}.description`, e.target.value)
              }
              placeholder="Description..."
              rows={2}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg resize-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// How It Works Editor
function HowItWorksEditor({ content, updateField, addItem, removeItem }) {
  return (
    <div className="space-y-6">
      <Input
        label="Section Title"
        value={content.title}
        onChange={(v) => updateField("title", v)}
      />
      <Input
        label="Subtitle"
        value={content.subtitle}
        onChange={(v) => updateField("subtitle", v)}
        multiline
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Steps</label>
          <button
            onClick={() =>
              addItem("steps", {
                step: (content.steps?.length || 0) + 1,
                title: "New Step",
                description: "",
              })
            }
            className="text-brand-bright-orange text-sm font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Step
          </button>
        </div>
        {content.steps?.map((step, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-brand-bright-orange text-white rounded-full flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </span>
              <input
                type="text"
                value={step.title}
                onChange={(e) =>
                  updateField(`steps.${idx}.title`, e.target.value)
                }
                placeholder="Step title"
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
              <button
                onClick={() => removeItem("steps", idx)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              value={step.description}
              onChange={(e) =>
                updateField(`steps.${idx}.description`, e.target.value)
              }
              placeholder="Description..."
              rows={2}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg resize-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Image Upload Component
function ImageUpload({
  label,
  value,
  onChange,
  previewClass = "aspect-video w-full",
}) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        onChange(data.url);
        Swal.fire({
          icon: "success",
          title: "Uploaded!",
          text: "Image uploaded successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Upload Failed",
          text: data.message || "Something went wrong",
        });
      }
    } catch (err) {
      console.error("Upload error:", err);
      Swal.fire({
        icon: "error",
        title: "Upload Error",
        text: "Failed to upload image",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="space-y-3">
        {value && (
          <div
            className={`relative ${previewClass} rounded-lg overflow-hidden border border-slate-200 bg-slate-100 group`}
          >
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-contain p-2"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </div>
        )}
        <div className="relative">
          <input
            type="file"
            onChange={handleUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            accept="image/*"
            disabled={uploading}
          />
          <button
            type="button"
            className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 border-dashed rounded-xl text-slate-600 font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />{" "}
                {value ? "Change Image" : "Upload Image"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Culture Editor
function CultureEditor({ content, updateField, addItem, removeItem }) {
  return (
    <div className="space-y-6">
      <Input
        label="Section Title"
        value={content.title}
        onChange={(v) => updateField("title", v)}
      />
      <Input
        label="Subtitle"
        value={content.subtitle}
        onChange={(v) => updateField("subtitle", v)}
      />
      <Input
        label="Description"
        value={content.description}
        onChange={(v) => updateField("description", v)}
        multiline
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Values</label>
          <button
            onClick={() =>
              addItem("values", {
                title: "New Value",
                description: "",
                image: "",
              })
            }
            className="text-brand-bright-orange text-sm font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Value
          </button>
        </div>
        {content.values?.map((value, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-xl space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={value.title}
                onChange={(e) =>
                  updateField(`values.${idx}.title`, e.target.value)
                }
                placeholder="Value title"
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg"
              />
              <button
                onClick={() => removeItem("values", idx)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <ImageUpload
              label="Value Image"
              value={value.image}
              onChange={(url) => updateField(`values.${idx}.image`, url)}
            />

            <textarea
              value={value.description}
              onChange={(e) =>
                updateField(`values.${idx}.description`, e.target.value)
              }
              placeholder="Description..."
              rows={2}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg resize-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Logo Marquee Editor
function LogoMarqueeEditor({ content, updateField, addItem, removeItem }) {
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        // Add new logo to the array
        addItem("logos", { name: "Partner", url: data.url });
        Swal.fire({
          icon: "success",
          title: "Uploaded!",
          text: "Logo added successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Upload Failed",
          text: data.message || "Something went wrong",
        });
      }
    } catch (err) {
      console.error("Upload error:", err);
      Swal.fire({
        icon: "error",
        title: "Upload Error",
        text: "Failed to upload logo",
      });
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = null;
    }
  };

  return (
    <div className="space-y-6">
      <Input
        label="Section Title"
        value={content.title}
        onChange={(v) => updateField("title", v)}
      />

      <div className="space-y-4">
        <label className="text-sm font-medium text-slate-700">
          Partner Logos
        </label>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {/* Existing Logos */}
          {content.logos?.map((logo, idx) => (
            <div
              key={idx}
              className="relative group aspect-square bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center p-4 hover:border-brand-bright-orange/50 transition-colors"
            >
              <img
                src={logo.url}
                alt="Partner Logo"
                className="max-w-full max-h-full object-contain"
              />
              <button
                onClick={() => removeItem("logos", idx)}
                className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-600"
                title="Remove logo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}

          {/* Add New Logo Button */}
          <label className="cursor-pointer aspect-square bg-slate-50 hover:bg-slate-100 border-2 border-dashed border-slate-300 hover:border-brand-bright-orange rounded-xl flex flex-col items-center justify-center gap-2 transition-all group">
            <input
              type="file"
              className="hidden"
              onChange={handleFileUpload}
              accept="image/*"
              disabled={uploading}
            />
            {uploading ? (
              <Loader2 className="w-6 h-6 text-brand-bright-orange animate-spin" />
            ) : (
              <Upload className="w-6 h-6 text-slate-400 group-hover:text-brand-bright-orange transition-colors" />
            )}
            <span className="text-xs font-medium text-slate-500 group-hover:text-brand-bright-orange transition-colors">
              {uploading ? "Uploading..." : "Add Logo"}
            </span>
          </label>
        </div>

        <p className="text-xs text-slate-500">
          Upload partner logos to display in the scrolling marquee. Supports
          PNG, JPG, SVG.
        </p>
      </div>
    </div>
  );
}
