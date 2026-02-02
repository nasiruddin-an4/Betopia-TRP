"use client";

import React from "react";
import { MessageSquare, Mail, Phone, Clock } from "lucide-react";

export default function MessagesPage() {
  const messages = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      subject: "Question about the program",
      message: "Hi, I wanted to know more about the eligibility criteria...",
      date: "2024-02-01",
      read: false,
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      subject: "Application Status",
      message: "Could you please update me on my application status?",
      date: "2024-01-30",
      read: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{messages.length}</p>
          <p className="text-sm text-slate-500">Total Messages</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {messages.filter((m) => !m.read).length}
          </p>
          <p className="text-sm text-slate-500">Unread</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">Today</p>
          <p className="text-sm text-slate-500">Last Message</p>
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200">
          <h2 className="font-bold text-slate-900">All Messages</h2>
        </div>

        <div className="divide-y divide-slate-100">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer ${
                !msg.read ? "bg-blue-50/50" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-slate-600 font-bold text-sm">
                    {msg.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-slate-900">{msg.name}</p>
                    {!msg.read && (
                      <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    )}
                  </div>
                  <p className="font-medium text-slate-700 text-sm mb-1">
                    {msg.subject}
                  </p>
                  <p className="text-slate-500 text-sm truncate">
                    {msg.message}
                  </p>
                </div>
                <span className="text-xs text-slate-400 shrink-0">
                  {msg.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <p className="text-amber-800 text-sm">
          <strong>Note:</strong> Contact form messages will appear here once the
          contact form is connected to the database.
        </p>
      </div>
    </div>
  );
}
