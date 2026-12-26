import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import VapiModule from "@vapi-ai/web";
import { saveCustomInterviewTranscript } from "../services/interview.api";
const Vapi = VapiModule.default;
export const VapiAssistant = ({ interview }) => {
  const vapiRef = useRef(null);

  const [callStatus, setCallStatus] = useState("idle");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const transcriptRef = useRef([]);

  const publicKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
  const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;

  useEffect(() => {
    if (!publicKey) {
      console.error("Vapi public key is missing.");
      return;
    }

    const vapi = new Vapi(publicKey);
    vapiRef.current = vapi;

    vapi.on("call-start", () => {
      setCallStatus("connected");
      console.log("VAPI CALL STARTED");
    });

    vapi.on("call-end", async () => {
      setCallStatus("ended");
      setIsSpeaking(false);

      const finalTranscript = transcriptRef.current;

      if (finalTranscript.length === 0) {
        toast.error("No interview transcript was captured.");
        return;
      }

      try {
        setIsSaving(true);

        const response = await saveCustomInterviewTranscript(
          interview._id,
          finalTranscript,
        );

        console.log("Transcript saved:", response);
        toast.success("Interview transcript saved successfully.");
      } catch (error) {
        console.error("Transcript saving failed:", error);

        toast.error(
          error.response?.data?.message ||
            "Failed to save interview transcript.",
        );
      } finally {
        setIsSaving(false);
      }
    });

    vapi.on("speech-start", () => {
      setIsSpeaking(true);
    });

    vapi.on("speech-end", () => {
      setIsSpeaking(false);
    });

    vapi.on("message", (message) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = {
          role: message.role,
          text: message.transcript,
        };

        transcriptRef.current = [...transcriptRef.current, newMessage];

        setTranscript(transcriptRef.current);
      }

      console.log("VAPI MESSAGE:", message);
    });

    vapi.on("error", (error) => {
      console.error("VAPI ERROR:", error);
      console.error("Vapi error:", error);
      console.error("Error JSON:", JSON.stringify(error, null, 2));

      setCallStatus("error");

      toast.error(error?.message || "Voice connection failed.");
    });

    return () => {
      if (vapiRef.current === vapi) {
        vapiRef.current = null;
      }

      vapi.stop();
    };
  }, [publicKey]);

  const startInterview = async () => {
    try {
      setCallStatus("connecting");

      const assistantOverrides = {
        variableValues: {
          interview_title: interview.title,
          target_role: interview.targetRole,
          duration_minutes: String(interview.duration),

          questions_json: JSON.stringify(
            interview.questions.map((question) => ({
              question: question.question,
              type: question.type,
              difficulty: question.difficulty,
            })),
          ),
        },
      };

      await vapiRef.current.start(assistantId, assistantOverrides);
    } catch (error) {
      console.error("Failed to start interview:", error);
      setCallStatus("error");
      toast.error("Unable to start interview.");
    }
  };

  const endInterview = () => {
    vapiRef.current?.stop();
  };

  return (
    <section className="vapi-interview">
      <div className="vapi-interview-header">
        <h2>AI Voice Interview</h2>

        <span className={`vapi-status ${callStatus}`}>
          {callStatus === "idle" && "Ready"}
          {callStatus === "connecting" && "Connecting..."}
          {callStatus === "connected" && "Live"}
          {callStatus === "ended" && "Ended"}
          {callStatus === "error" && "Error"}
        </span>
      </div>

      <div className="vapi-interview-center">
        <div className={`vapi-mic-circle ${isSpeaking ? "speaking" : ""}`}>
          🎙️
        </div>

        <h3>
          {callStatus === "connecting" && "Connecting to interviewer..."}
          {callStatus === "connected" &&
            (isSpeaking
              ? "AI Interviewer is speaking"
              : "Listening to your answer")}
          {callStatus === "ended" && "Interview ended"}
          {callStatus === "error" && "Something went wrong"}
          {callStatus === "idle" && "Ready to begin?"}
        </h3>

        <p>
          {callStatus === "connected"
            ? "Speak clearly and answer naturally."
            : "Your AI interviewer is ready to conduct your interview."}
        </p>
      </div>

      <div className="vapi-controls">
        {callStatus !== "connected" && callStatus !== "connecting" && (
          <button
            className="vapi-start-button"
            onClick={startInterview}
            disabled={callStatus === "connecting"}
          >
            {callStatus === "connecting" ? "Connecting..." : "Start Interview"}
          </button>
        )}

        {(callStatus === "connected" || callStatus === "connecting") && (
          <button className="vapi-end-button" onClick={endInterview}>
            End Interview
          </button>
        )}
      </div>

      <div className="vapi-transcript">
        <h3>Conversation Transcript</h3>

        {transcript.length === 0 ? (
          <p className="vapi-empty-transcript">
            Your conversation will appear here.
          </p>
        ) : (
          transcript.slice(-4).map((message, index) => (
            <div key={index} className={`vapi-message ${message.role}`}>
              <strong>
                {message.role === "assistant" ? "AI Interviewer" : "You"}
              </strong>

              <p>{message.text}</p>
            </div>
          ))
        )}
      </div>
      {isSaving && (
        <p className="vapi-saving-status">
          Saving your interview transcript...
        </p>
      )}
    </section>
  );
};
