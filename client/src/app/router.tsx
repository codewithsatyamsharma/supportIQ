import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";

import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ComingSoonPage from "../features/dashboard/pages/ComingSoonPage";
import TicketsPage from "../features/dashboard/pages/TicketsPage";

import ProtectedRoute from "../components/layouts/ProtectedRoute";
import DashboardLayout from "../components/layouts/DashboardLayout";
import ChatPage from "../features/chat/pages/ChatPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },

  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
  path: "/chat",
  element: <ChatPage />,
},
          {
            path: "/tickets",
            element: <TicketsPage />,
          },
          {
            path: "/settings",
            element: <ComingSoonPage />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;