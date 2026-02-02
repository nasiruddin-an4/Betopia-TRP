import "../globals.css";

export const metadata = {
  title: "Admin Dashboard | BTRP",
  description: "Betopia Tech Recruitment Program Admin Dashboard",
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-100">{children}</body>
    </html>
  );
}
