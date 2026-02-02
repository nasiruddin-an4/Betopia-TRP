"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ContentPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to hero section by default
    router.replace("/admin/dashboard/content/hero");
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64">
      <p className="text-slate-500">Redirecting...</p>
    </div>
  );
}
