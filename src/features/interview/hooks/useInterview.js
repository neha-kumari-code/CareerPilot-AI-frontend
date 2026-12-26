import { useContext } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";
import toast from "react-hot-toast";
import { useEffect } from "react";
import {
  generateInterviewReport,
  getReportById,
  getAllReports,
  generateResumePDF,
} from "../services/interview.api";
export const useInterview = () => {
  const { interviewId } = useParams();
  console.log("interviewId:", interviewId);
  const context = useContext(InterviewContext);
  const { loading, setLoading, report, setReport, reports, setReports } =
    context;

  const generateReport = async ({
    resumeFile,
    selfDescription,
    jobDescription,
  }) => {
    setLoading(true);

    try {
      const data = await generateInterviewReport({
        resumeFile,
        selfDescription,
        jobDescription,
      });

      setReport(data.interviewReport);
      return data.interviewReport;
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const generateReportById = async (interviewId) => {
    setLoading(true);

    try {
      const data = await getReportById(interviewId);
      setReport(data.interviewReport);
      return data.interviewReport;
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const generateAllReports = async () => {
    setLoading(true);

    try {
      const data = await getAllReports();
      setReports(data.reports);
      return data.reports;
    } catch (error) {
      console.error(error.response?.data?.message || error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getResumePdf = async (interviewReportId) => {
    const toastId = toast.loading("Generating your resume PDF...");
    try {
      console.log("Downloading PDF for:", interviewReportId);

      const response = await generateResumePDF({ interviewReportId });

      const url = window.URL.createObjectURL(response);

      const link = document.createElement("a");
      link.href = url;
      link.download = `resume_${interviewReportId}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
      toast.success("Resume downloaded successfully!", {
        id: toastId,
      });
    } catch (error) {
      console.error("PDF Download Error:", error);

      let message = "Failed to download resume.";

      if (error.response?.data instanceof Blob) {
        const errorText = await error.response.data.text();

        try {
          message = JSON.parse(errorText).message || message;
        } catch {
          // Keep default error message.
        }
      }

      toast.error(message, { id: toastId });
    }
  };

  useEffect(() => {
    let isActive = true;

    const loadInterviewData = async () => {
      setLoading(true);

      try {
        if (!interviewId) {
          const data = await getAllReports();

          if (isActive) {
            setReports(data.reports);
          }
        } else {
          const data = await getReportById(interviewId);

          if (isActive) {
            setReport(data.interviewReport);
          }
        }
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadInterviewData();

    return () => {
      isActive = false;
    };
  }, [interviewId, setLoading, setReports, setReport]);
  return {
    loading,
    report,
    reports,
    generateReport,
    generateReportById,
    generateAllReports,
    getResumePdf,
  };
};
