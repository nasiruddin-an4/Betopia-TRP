import "../globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export const metadata = {
  title: "Betopia Tech Recruitment Program || BTRP",
  description: "Betopia Tech Recruitment Program (BTRP)",
};

export default function MainLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
