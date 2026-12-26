import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export const generateInterviewReport = async ({
  resumeFile,
  selfDescription,
  jobDescription,
}) => {
  const formData = new FormData();
  formData.append("resume", resumeFile);
  formData.append("selfDescription", selfDescription);
  formData.append("jobDescription", jobDescription);

  const response = await api.post("/api/interview", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getAllReports = async () => {
  const response = await api.get("/api/interview/all-reports");
  return response.data;
};

export const getReportById = async (interviewId) => {
  const response = await api.get(`/api/interview/report/${interviewId}`);
  return response.data;
};

export const generateResumePDF = async ({ interviewReportId }) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewReportId}`,
    null,
    {
      responseType: "blob",
    },
  );
  return response.data;
};

export const createCustomInterview = async (interviewData) => {
  const response = await api.post("/api/custom-interviews", interviewData);
  return response.data;
};

export const getAllCustomInterviews = async () => {
  const response = await api.get("/api/custom-interviews");
  return response.data;
};

export const getCustomInterviewById = async (interviewId) => {
  const response = await api.get(`/api/custom-interviews/${interviewId}`);
  return response.data;
};

export const generateCustomInterviewQuestions = async (interviewId) => {
  const response = await api.post(
    `/api/custom-interviews/${interviewId}/generate-questions`,
  );

  return response.data;
};

export const saveCustomInterviewTranscript = async (
  interviewId,
  transcript,
) => {
  const response = await api.patch(
    `/api/custom-interviews/${interviewId}/transcript`,
    { transcript },
  );

  return response.data;
};
