import React, { useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import "../style/customInterview.scss";
import {
  createCustomInterview,
  generateCustomInterviewQuestions,
} from "../services/interview.api";

const defaultSkills = [
  "C++",
  "Java",
  "Python",
  "JavaScript",
  "React",
  "Node.js",
  "DSA",
  "OOPs",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "System Design",
];

const questionOptions = [
  {
    id: "technical",
    label: "Technical Questions",
    description: "Test your technical knowledge.",
  },
  {
    id: "dsa",
    label: "DSA & Coding",
    description: "Solve programming and algorithm problems.",
  },
  {
    id: "projects",
    label: "Project Based",
    description: "Discuss your projects and implementation.",
  },
  {
    id: "behavioral",
    label: "Behavioral",
    description: "Practice HR and situational questions.",
  },
];

export const CustomInterview = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [duration, setDuration] = useState("30");

  const [skills, setSkills] = useState(["C++", "DSA", "OOPs"]);
  const [customSkill, setCustomSkill] = useState("");

  const [questionTypes, setQuestionTypes] = useState([
    "technical",
    "dsa",
    "projects",
  ]);

  const [difficulty, setDifficulty] = useState("Medium");
  const [showPreview, setShowPreview] = useState(false);

  const [saving, setSaving] = useState(false);
  const [savedInterview, setSavedInterview] = useState(null);

  const [generating, setGenerating] = useState(false);

  const handleSkillToggle = (skill) => {
    setSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill],
    );

    markSetupChanged();
  };

  const handleAddSkill = (e) => {
    e.preventDefault();

    const skill = customSkill.trim();

    if (!skill) return;

    if (skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      toast.error("This skill is already selected.");
      return;
    }

    setSkills((previous) => [...previous, skill]);
    setCustomSkill("");
    markSetupChanged();
  };

  const handleQuestionToggle = (questionId) => {
    setQuestionTypes((previous) =>
      previous.includes(questionId)
        ? previous.filter((item) => item !== questionId)
        : [...previous, questionId],
    );

    markSetupChanged();
  };

  const handleReviewSetup = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter an interview title.");
      return;
    }

    if (!targetRole.trim()) {
      toast.error("Please enter your target role.");
      return;
    }

    if (skills.length === 0) {
      toast.error("Please select at least one skill.");
      return;
    }

    if (questionTypes.length === 0) {
      toast.error("Please select at least one question type.");
      return;
    }

    setShowPreview(true);
    toast.success("Your interview setup is ready for review.");
  };

  const handleSaveInterview = async () => {
    if (saving || generating) return;

    setSaving(true);

    try {
      let interviewId = savedInterview?._id;

      // Step 1: Save configuration if it hasn't been saved already
      if (!interviewId) {
        const interviewData = {
          title: title.trim(),
          targetRole: targetRole.trim(),
          skills,
          questionTypes,
          difficulty,
          duration: Number(duration),
        };

        const createResponse = await createCustomInterview(interviewData);

        const createdInterview = createResponse.customInterview;

        if (!createdInterview?._id) {
          throw new Error("Interview was saved but its ID was not returned.");
        }

        interviewId = createdInterview._id;
        setSavedInterview(createdInterview);
      }

      // Step 2: Generate questions using Gemini
      setSaving(false);
      setGenerating(true);

      const generationResponse =
        await generateCustomInterviewQuestions(interviewId);

      if (!generationResponse.interview?._id) {
        throw new Error("Interview questions were not generated successfully.");
      }

      toast.success("Your custom interview is ready!");

      // Step 3: Navigate to the custom interview session
      navigate(`/custom-interview/${interviewId}`);
    } catch (error) {
      console.error("Custom interview error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to prepare your interview. Please try again.",
      );
    } finally {
      setSaving(false);
      setGenerating(false);
    }
  };

  const selectedQuestionLabels = questionOptions
    .filter((option) => questionTypes.includes(option.id))
    .map((option) => option.label);

  const markSetupChanged = () => {
    setShowPreview(false);
    setSavedInterview(null);
  };

  return (
    <main className="custom-interview-page">
      <header className="custom-page-header">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← Dashboard
        </button>

        <p className="custom-eyebrow">PERSONALIZED MOCK INTERVIEW</p>

        <h1>
          Build Your <span>Custom Interview</span>
        </h1>

        <p>
          Choose what you want to practice. Our AI interviewer will be
          configured around your goals.
        </p>
      </header>

      <form className="custom-interview-form" onSubmit={handleReviewSetup}>
        {/* Interview Details */}
        <section className="setup-section">
          <div className="setup-section-heading">
            <span className="setup-number">01</span>
            <div>
              <h2>Interview Details</h2>
              <p>Give your practice session a name and target role.</p>
            </div>
          </div>

          <div className="setup-fields">
            <div className="setup-field">
              <label htmlFor="interviewTitle">Interview Title</label>
              <input
                id="interviewTitle"
                type="text"
                placeholder="e.g. SDE Internship Preparation"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  markSetupChanged();
                }}
                maxLength={100}
              />
            </div>

            <div className="setup-field">
              <label htmlFor="targetRole">Target Role</label>
              <input
                id="targetRole"
                type="text"
                placeholder="e.g. Software Development Engineer Intern"
                value={targetRole}
                onChange={(e) => {
                  setTargetRole(e.target.value);
                  markSetupChanged();
                }}
                maxLength={100}
              />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="setup-section">
          <div className="setup-section-heading">
            <span className="setup-number">02</span>
            <div>
              <h2>Select Your Skills</h2>
              <p>Select the skills you want the interviewer to focus on.</p>
            </div>
          </div>

          <div className="skill-grid">
            {defaultSkills.map((skill) => (
              <button
                type="button"
                key={skill}
                className={`skill-option ${
                  skills.includes(skill) ? "selected" : ""
                }`}
                onClick={() => handleSkillToggle(skill)}
              >
                <span>{skills.includes(skill) ? "✓" : "+"}</span>
                {skill}
              </button>
            ))}
          </div>

          <div className="custom-skill-input">
            <input
              type="text"
              placeholder="Add your own skill..."
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              maxLength={50}
            />

            <button type="button" onClick={handleAddSkill}>
              + Add Skill
            </button>
          </div>

          {skills.length > 0 && (
            <div className="selected-skills">
              <span>Selected ({skills.length}):</span>

              <div className="selected-skill-list">
                {skills.map((skill) => (
                  <span className="selected-skill" key={skill}>
                    {skill}
                    <button
                      type="button"
                      aria-label={`Remove ${skill}`}
                      onClick={() => handleSkillToggle(skill)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Question Types */}
        <section className="setup-section">
          <div className="setup-section-heading">
            <span className="setup-number">03</span>
            <div>
              <h2>Question Types</h2>
              <p>Choose the categories you want to practice.</p>
            </div>
          </div>

          <div className="question-type-grid">
            {questionOptions.map((option) => {
              const selected = questionTypes.includes(option.id);

              return (
                <button
                  type="button"
                  key={option.id}
                  className={`question-type-card ${selected ? "selected" : ""}`}
                  onClick={() => handleQuestionToggle(option.id)}
                >
                  <span className="question-check">{selected ? "✓" : "+"}</span>

                  <strong>{option.label}</strong>
                  <small>{option.description}</small>
                </button>
              );
            })}
          </div>
        </section>

        {/* Difficulty */}
        <section className="setup-section">
          <div className="setup-section-heading">
            <span className="setup-number">04</span>
            <div>
              <h2>Difficulty Level</h2>
              <p>Choose the level that matches your preparation.</p>
            </div>
          </div>

          <div className="difficulty-options">
            {["Easy", "Medium", "Hard"].map((level) => (
              <button
                type="button"
                key={level}
                className={`difficulty-option difficulty-${level.toLowerCase()} ${
                  difficulty === level ? "selected" : ""
                }`}
                onClick={() => {
                  setDifficulty(level);
                  markSetupChanged();
                }}
              >
                {level}
                {difficulty === level && <span>✓</span>}
              </button>
            ))}
          </div>
        </section>

        {/* Duration */}
        <section className="setup-section">
          <div className="setup-section-heading">
            <span className="setup-number">05</span>
            <div>
              <h2>Interview Duration</h2>
              <p>How long would you like your interview to last?</p>
            </div>
          </div>

          <div className="duration-options">
            {[
              { value: "15", label: "15 Minutes" },
              { value: "30", label: "30 Minutes" },
              { value: "45", label: "45 Minutes" },
              { value: "60", label: "60 Minutes" },
            ].map((item) => (
              <button
                type="button"
                key={item.value}
                className={`duration-option ${
                  duration === item.value ? "selected" : ""
                }`}
                onClick={() => {
                  setDuration(item.value);
                  markSetupChanged();
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <div className="setup-submit">
          <p>Review your choices before generating interview questions.</p>

          <button type="submit" className="review-setup-button">
            Review Interview Setup →
          </button>
        </div>
      </form>

      {/* Local Setup Preview */}
      {showPreview && (
        <section className="setup-preview">
          <div className="preview-heading">
            <div>
              <span className="custom-eyebrow">YOUR CONFIGURATION</span>
              <h2>Interview Setup Preview</h2>
            </div>
            <span className="preview-ready">Ready for next step</span>
          </div>

          <div className="preview-details">
            <div>
              <small>Interview Title</small>
              <strong>{title}</strong>
            </div>

            <div>
              <small>Target Role</small>
              <strong>{targetRole}</strong>
            </div>

            <div>
              <small>Duration</small>
              <strong>{duration} minutes</strong>
            </div>

            <div>
              <small>Difficulty</small>
              <strong>{difficulty}</strong>
            </div>
          </div>

          <div className="preview-group">
            <small>Skills</small>
            <div className="preview-tags">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="preview-group">
            <small>Question Types</small>
            <div className="preview-tags">
              {selectedQuestionLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>

          <p className="preview-note">
            This configuration is currently a local preview. The next step will
            connect it to the backend and generate personalized interview
            questions.
          </p>
          <div className="setup-submit">
            <button
              type="button"
              className="review-setup-button"
              onClick={handleSaveInterview}
              disabled={saving || generating}
            >
              {saving
                ? "Saving Configuration..."
                : generating
                  ? "Generating Your Questions..."
                  : savedInterview
                    ? "Retry Question Generation →"
                    : "Save & Continue →"}
            </button>
          </div>

          {(saving || generating) && (
            <p className="preview-note">
              {saving
                ? "Saving your interview configuration..."
                : "AI is preparing personalized interview questions. Please wait."}
            </p>
          )}

          {savedInterview && (
            <p className="preview-note">
              Your interview configuration has been saved successfully. You can
              now proceed to the question-generation stage.
            </p>
          )}
        </section>
      )}
    </main>
  );
};
