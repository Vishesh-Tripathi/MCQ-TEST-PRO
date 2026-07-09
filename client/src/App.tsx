import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { AdminLayout } from "./components/layout/AdminLayout";
import { ProtectedRoute } from "./routes/ProtectedRoute";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import QuizGroupsPage from "./pages/QuizGroupsPage";
import GroupSetupPage from "./pages/GroupSetupPage";
import PracticeQuizPage from "./pages/PracticeQuizPage";
import MockTestPage from "./pages/MockTestPage";
import ResultPage from "./pages/ResultPage";
import ReviewPage from "./pages/ReviewPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminGroupsPage from "./pages/admin/AdminGroupsPage";
import AdminUploadPage from "./pages/admin/AdminUploadPage";
import AdminQuestionsPage from "./pages/admin/AdminQuestionsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="groups" element={<QuizGroupsPage />} />
        <Route path="groups/:id" element={<GroupSetupPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<UserDashboardPage />} />
          <Route path="results/:id" element={<ResultPage />} />
          <Route path="results/:id/review" element={<ReviewPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="quiz/practice/:groupId" element={<PracticeQuizPage />} />
        <Route path="quiz/mock/:groupId" element={<MockTestPage />} />
      </Route>

      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="groups" element={<AdminGroupsPage />} />
          <Route path="groups/:id/upload" element={<AdminUploadPage />} />
          <Route path="groups/:id/questions" element={<AdminQuestionsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
