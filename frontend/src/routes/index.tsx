import { createBrowserRouter, Navigate, Route, createRoutesFromElements } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout";
import { AuthLayout } from "../layouts/AuthLayout";
import { LandingPage } from "../features/public/LandingPage";
import { AboutPage } from "../features/public/AboutPage";
import { HowItWorksPage } from "../features/public/HowItWorksPage";
import { LoginPage } from "../features/public/LoginPage";
import { RegisterPage } from "../features/public/RegisterPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { RoleRoute } from "./RoleRoute";
import { AdminRoutes } from "./adminRoutes";
import { SuperRoutes } from "./superRoutes";
import { StudentLayout } from "../layouts/StudentLayout";
import { StudentHomePage } from "../features/student/home/pages/StudentHomePage";
import { MenuexplorerPage } from "../features/student/menu-explorer/pages/MenuexplorerPage";
import { WeeklymenuPage } from "../features/student/weekly-menu/pages/WeeklymenuPage";
import { FoodfeedbackPage } from "../features/student/food-feedback/pages/FoodfeedbackPage";
import { PreferencesPage } from "../features/student/preferences/pages/PreferencesPage";
import { ActivityPage } from "../features/student/activity/pages/ActivityPage";
import { ProfilePage } from "../features/student/profile/pages/ProfilePage";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<StudentHomePage />} />
        <Route path="menu" element={<MenuexplorerPage />} />
        <Route path="weekly-menu" element={<WeeklymenuPage />} />
        <Route path="feedback" element={<FoodfeedbackPage />} />
        <Route path="preferences" element={<PreferencesPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute role="mess_admin" />}>{AdminRoutes()}</Route>
        <Route element={<RoleRoute role="super_admin" />}>{SuperRoutes()}</Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </>
  )
);
