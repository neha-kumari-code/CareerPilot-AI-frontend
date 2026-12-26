import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { getCustomInterviewById } from "../services/interview.api";
import "../style/customInterviewSession.scss";
import { VapiAssistant } from "../components/VapiAssistant.jsx";

export const CustomInterviewSession = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchInterview = async () => {
      try {
        setLoading(true);

        const data = await getCustomInterviewById(interviewId);

        if (isActive) {
          setInterview(data.customInterview);
        }
      } catch (error) {
        console.error("Fetch custom interview:", error);

        toast.error(
          error.response?.data?.message ||
            "Unable to load your custom interview.",
        );

        if (isActive) {
          navigate("/");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchInterview();

    return () => {
      isActive = false;
    };
  }, [interviewId, navigate]);

  if (loading) {
    return (
      <main className="custom-session-loading">
        <div className="session-loader" />
        <h2>Preparing your interview...</h2>
        <p>Getting your personalized interview session ready.</p>
      </main>
    );
  }

  if (!interview) {
    return null;
  }

  return (
    <main className="custom-session-page">
      <header className="custom-session-header">
        <button className="session-back-button" onClick={() => navigate("/")}>
          ← Dashboard
        </button>

        <span className="custom-eyebrow">PREPSPHERE AI · CUSTOM INTERVIEW</span>

        <h1>{interview.title}</h1>

        <p>
          Get ready for your {interview.targetRole} interview. Your personalized
          questions are prepared.
        </p>
      </header>

      <section className="session-overview">
        <div className="session-overview-heading">
          <div>
            <span className="custom-eyebrow">SESSION OVERVIEW</span>
            <h2>Your Interview Details</h2>
          </div>

          <span className="session-status">
            {interview.status === "questions_generated"
              ? "Ready"
              : interview.status}
          </span>
        </div>

        <div className="session-stats">
          <div className="session-stat">
            <span>Target Role</span>
            <strong>{interview.targetRole}</strong>
          </div>

          <div className="session-stat">
            <span>Duration</span>
            <strong>{interview.duration} minutes</strong>
          </div>

          <div className="session-stat">
            <span>Difficulty</span>
            <strong>{interview.difficulty}</strong>
          </div>

          <div className="session-stat">
            <span>Total Questions</span>
            <strong>{interview.questions?.length || 0}</strong>
          </div>
        </div>

        <div className="session-detail-group">
          <h3>Skills Being Evaluated</h3>

          <div className="session-tags">
            {interview.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="session-detail-group">
          <h3>Question Categories</h3>

          <div className="session-tags">
            {interview.questionTypes.map((type) => (
              <span key={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="session-instructions">
        <div className="session-instruction-icon">🎙️</div>

        <h2>Before You Begin</h2>

        <p>
          Your AI interviewer will ask personalized questions based on your
          selected skills and target role.
        </p>

        <ul>
          <li>Find a quiet place with a stable internet connection.</li>
          <li>Allow microphone access when requested.</li>
          <li>Listen carefully and answer each question clearly.</li>
          <li>Explain your reasoning when answering technical questions.</li>
          <li>Your performance will be evaluated after the interview.</li>
        </ul>

        <div className="session-ready-message">
          <span>✓</span>
          {interview.questions?.length || 0} personalized questions successfully
          generated.
        </div>

        <VapiAssistant interview={interview} />
      </section>
    </main>
  );
};
