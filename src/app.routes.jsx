import { createBrowserRouter } from "react-router";
import { Login } from "./features/auth/pages/Login";
import { Register } from "./features/auth/pages/Register";
import { Protected } from "./features/auth/components/Protected";
import { Home } from "./features/interview/pages/Home";
import { CreatePlan } from "./features/interview/pages/CreatePlan";
import { Interview } from "./features/interview/pages/interview";
import { CustomInterview } from "./features/interview/pages/CustomInterview";
import { CustomInterviewSession } from "./features/interview/pages/CustomInterviewSession";
export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <Protected>
        <Home />
      </Protected>
    ),
  },
  {
    path: "/create-plan",
    element: (
      <Protected>
        <CreatePlan />
      </Protected>
    ),
  },
  {
    path: "/interview/:interviewId",
    element: (
      <Protected>
        <Interview />
      </Protected>
    ),
  },
  {
    path: "/custom-interview",
    element: <CustomInterview />,
  },
  {
    path: "/custom-interview/:interviewId",
    element: (
      <Protected>
        <CustomInterviewSession />
      </Protected>
    ),
  },
]);
