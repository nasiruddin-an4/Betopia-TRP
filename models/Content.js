import mongoose from "mongoose";

const ContentSchema = new mongoose.Schema({
  section: {
    type: String,
    required: true,
    unique: true,
    enum: [
      "hero",
      "benefits",
      "criteria",
      "howItWorks",
      "culture",
      "logoMarquee",
    ],
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Default content data
ContentSchema.statics.getDefaults = function () {
  return {
    hero: {
      badge: "Leading Tech Recruitment Program",
      title: "Launch Your Tech Career that Fits Your Life",
      subtitle:
        "Join the region's most exclusive recruitment initiative. We don't just find jobs; we build careers through elite mentorship, high-impact projects, and global exposure.",
      ctaText: "Apply Now",
      stats: [
        { value: "500+", label: "Candidates Placed" },
        { value: "50+", label: "Partner Companies" },
        { value: "95%", label: "Success Rate" },
      ],
    },
    benefits: {
      title: "Why Join BTRP?",
      subtitle:
        "Discover the advantages of being part of our exclusive tech recruitment program",
      items: [
        {
          icon: "Briefcase",
          title: "Competitive Salary",
          description:
            "Industry-leading compensation packages with performance bonuses",
        },
        {
          icon: "Clock",
          title: "Flexible Hours",
          description: "Work-life balance with remote and hybrid options",
        },
        {
          icon: "Heart",
          title: "Health Insurance",
          description: "Comprehensive health coverage for you and your family",
        },
        {
          icon: "TrendingUp",
          title: "Career Growth",
          description: "Clear progression paths with mentorship programs",
        },
        {
          icon: "Users",
          title: "Great Team",
          description: "Collaborate with talented professionals worldwide",
        },
        {
          icon: "Award",
          title: "Recognition",
          description: "Your achievements celebrated and rewarded",
        },
      ],
    },
    criteria: {
      title: "Who Can Apply?",
      subtitle: "Check if you meet our eligibility criteria",
      items: [
        {
          title: "Final Year Students",
          description:
            "Currently in your final year of Bachelor's or Master's degree",
        },
        {
          title: "Fresh Graduates",
          description: "Graduated within the last 12 months",
        },
        {
          title: "Tech Enthusiasts",
          description: "Passionate about technology and innovation",
        },
        {
          title: "Strong Academics",
          description: "Minimum CGPA of 3.0 or equivalent",
        },
      ],
    },
    howItWorks: {
      title: "How It Works",
      subtitle: "Your journey from application to career",
      steps: [
        {
          step: 1,
          title: "Submit Application",
          description: "Fill out the form and upload your CV",
        },
        {
          step: 2,
          title: "Initial Screening",
          description: "Our team reviews your application",
        },
        {
          step: 3,
          title: "Technical Assessment",
          description: "Complete online coding challenges",
        },
        {
          step: 4,
          title: "Interview",
          description: "Meet with our recruitment team",
        },
        {
          step: 5,
          title: "Onboarding",
          description: "Welcome to the BTRP family!",
        },
      ],
    },
    culture: {
      title: "Our Culture",
      subtitle: "What makes BTRP special",
      description:
        "At Betopia, we believe in fostering innovation, collaboration, and continuous learning. Our culture is built on trust, transparency, and a shared vision for excellence.",
      values: [
        {
          title: "Innovation",
          description: "We embrace new ideas and technologies",
        },
        {
          title: "Collaboration",
          description: "We work together to achieve great things",
        },
        {
          title: "Growth",
          description: "We invest in your personal development",
        },
        { title: "Integrity", description: "We do what's right, always" },
      ],
    },
    logoMarquee: {
      title: "Trusted by Leading Companies",
      logos: [
        { name: "Google", url: "/logos/google.png" },
        { name: "Microsoft", url: "/logos/microsoft.png" },
        { name: "Amazon", url: "/logos/amazon.png" },
        { name: "Meta", url: "/logos/meta.png" },
        { name: "Apple", url: "/logos/apple.png" },
      ],
    },
  };
};

export default mongoose.models.Content ||
  mongoose.model("Content", ContentSchema);
