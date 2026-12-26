import React from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import { useInterview } from "../hooks/useInterview";
import "../style/dashboard.scss";

const features = [
  {
    title: "Create Interview Plan",
    description:
      "Analyze your resume and a job description. Get a match score, technical questions, skill gaps and a preparation roadmap.",
    icon: "📋",
    path: "/create-plan",
    category: "INTERVIEW PREPARATION",
  },
  {
    title: "Custom Interview",
    description:
      "Choose your skills, topics, difficulty and interview type. Practice with an AI voice interviewer.",
    icon: "🎙️",
    path: "/custom-interview",
    category: "MOCK INTERVIEW",
  },
  {
    title: "AI Resume Builder",
    description:
      "Generate a professional ATS-friendly resume and tailor it to your target job description.",
    icon: "📄",
    path: "/resume-builder",
    category: "RESUME TOOLS",
  },
  {
    title: "Skill Gap Analyzer",
    description:
      "Identify the skills you need to improve and get a personalized learning roadmap.",
    icon: "🎯",
    path: "/skill-gap",
    category: "CAREER DEVELOPMENT",
  },
  {
    title: "Topic-wise Practice",
    description:
      "Practice DSA, programming languages, core CS subjects and project-related questions.",
    icon: "💻",
    path: "/practice",
    category: "LEARNING",
  },
  {
    title: "Performance Analytics",
    description:
      "Track your interview scores, strengths, weaknesses and preparation progress.",
    icon: "📊",
    path: "/analytics",
    category: "YOUR PROGRESS",
  },
];

export const Home = () => {
  const navigate = useNavigate();
  const { user, handleLogout } = useAuth();
  const { reports } = useInterview();

  const handleSignOut = async () => {
    const success = await handleLogout();

    if (success) {
      navigate("/login");
    }
  };

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span className="brand-icon">P</span>
          <span>PrepSphere AI</span>
        </div>

        <div className="dashboard-user">
          <span className="user-name">
            {user?.name || user?.email || "User"}
          </span>
          <button onClick={handleSignOut} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <section className="dashboard-welcome">
        <p className="dashboard-eyebrow">YOUR CAREER WORKSPACE</p>
        <h1>
          Welcome back, <span>{user?.name?.split(" ")[0] || "there"}!</span>
        </h1>
        <p>
          Prepare for your next opportunity with personalized AI-powered
          interview preparation.
        </p>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <span>Interview Plans</span>
          <strong>{reports.length}</strong>
          <small>Plans generated</small>
        </div>

        <div className="stat-card">
          <span>Practice Sessions</span>
          <strong>0</strong>
          <small>Voice interviews completed</small>
        </div>

        <div className="stat-card">
          <span>Preparation</span>
          <strong>Start</strong>
          <small>Your next opportunity awaits</small>
        </div>
      </section>

      <section className="dashboard-features">
        <div className="section-heading">
          <div>
            <h2>Your preparation tools</h2>
            <p>Choose what you want to work on today.</p>
          </div>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="feature-card"
              onClick={() => navigate(feature.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  navigate(feature.path);
                }
              }}
            >
              <div className="feature-card-top">
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-arrow">↗</span>
              </div>

              <span className="feature-category">{feature.category}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <span className="feature-link">Explore feature →</span>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-recent">
        <div>
          <h2>Recent interview plans</h2>
          <p>Continue reviewing your previous preparation plans.</p>
        </div>

        {reports.length === 0 ? (
          <div className="empty-state">
            <span>📚</span>
            <h3>No interview plans yet</h3>
            <p>Create your first personalized interview plan to get started.</p>
            <button onClick={() => navigate("/create-plan")}>
              Create Interview Plan
            </button>
          </div>
        ) : (
          <div className="recent-list">
            {reports.slice(0, 5).map((report) => (
              <button
                key={report._id}
                className="recent-item"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <span>📄</span>
                <span>{report.title || "Untitled Position"}</span>
                <span>View report →</span>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
