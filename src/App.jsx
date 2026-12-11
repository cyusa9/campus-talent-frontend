import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SkillPage from "./pages/SkillPage";
import OpportunityPage from "./pages/OpportunityPage";
import StudentPage from "./pages/StudentPage";
import StudentHistoryPage from "./pages/StudentHistoryPage";
import RecruiterPage from "./pages/RecruiterPage";
import RecruiterDetailPage from "./pages/RecruiterDetailPage";
import ApplicationPage from "./pages/ApplicationPage";
import ApplicationFormPage from "./pages/ApplicationFormPage";
import ApplicationDetailPage from "./pages/ApplicationDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="skills" element={<SkillPage />} />
        <Route path="opportunities" element={<OpportunityPage />} />
        <Route path="students" element={<StudentPage />} />
        <Route
          path="students/:regNumber/project-tasks"
          element={<StudentHistoryPage />}
        />
        <Route path="recruiters" element={<RecruiterPage />} />
        <Route path="recruiters/:id" element={<RecruiterDetailPage />} />
        <Route path="applications" element={<ApplicationPage />} />
        <Route path="applications/new" element={<ApplicationFormPage />} />
        <Route path="applications/:id" element={<ApplicationDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
