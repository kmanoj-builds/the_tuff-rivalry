import { Route, Routes } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "../components/layout/AppLayout";
import { BrandLogo } from "../components/common/BrandLogo";
import { ProtectedRoute } from "../components/common/ProtectedRoute";
import { Button } from "../components/ui/Button";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { HomePage } from "../features/home/HomePage";
import { LoginPage } from "../features/auth/LoginPage";
import { RegisterPage } from "../features/auth/RegisterPage";
import { SetupPage } from "../features/auth/SetupPage";
import { TeamsPage } from "../features/teams/TeamsPage";
import { SeriesPage } from "../features/series/SeriesPage";

function PlaceholderPage({ title, description }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
      <h1 className="font-display text-xl font-semibold text-ink">{title}</h1>
      <p className="mt-2 text-sm text-ink-muted">
        {description ||
          "This feature module is scaffolded and ready for implementation."}
      </p>
    </div>
  );
}

function PublicPlaceholderPage({ title, description, backTo = "/", backLabel = "Back to Home" }) {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <header className="border-b border-line bg-nav">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <BrandLogo size={32} />
          <Button to={backTo} variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backLabel}</span>
          </Button>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-line bg-card p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            {description}
          </p>
          <div className="pt-2">
            <Button to={backTo} variant="primary" size="md">
              {backLabel}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/setup" element={<SetupPage />} />
      <Route path="/admin/register" element={<SetupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/invite" element={<RegisterPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/forgot-password"
        element={
          <PublicPlaceholderPage
            title="Reset Password"
            description="Email password resets are not configured yet. Please contact a community admin to reset your password."
            backTo="/login"
            backLabel="Back to Login"
          />
        }
      />
      <Route
        path="/live"
        element={
          <PublicPlaceholderPage
            title="Live Match Viewer"
            description="Real-time guest live scoring powered by Socket.IO will be connected once the scoring engine is built."
          />
        }
      />

      {/* Protected app shell routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/matches" element={<PlaceholderPage title="Matches" />} />
          <Route path="/players" element={<TeamsPage />} />
          <Route
            path="/stats"
            element={<PlaceholderPage title="Statistics & Awards" />}
          />
          <Route
            path="/gallery"
            element={<PlaceholderPage title="Community Gallery" />}
          />
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <PublicPlaceholderPage
            title="Page Not Found"
            description="The page you requested does not exist."
          />
        }
      />
    </Routes>
  );
}
