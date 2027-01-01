import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { AuthLayout } from "./components/AuthLayout";
import { useGetSetupStatusQuery, useSetupAdminMutation } from "./authApi";

export function SetupPage() {
  const navigate = useNavigate();
  const { data: statusData, isLoading: checkingStatus } =
    useGetSetupStatusQuery();
  const [setupAdmin, { isLoading }] = useSetupAdminMutation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (checkingStatus) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-ink-muted">
          <span className="h-4 w-4 rounded-full border-2 border-team-a border-t-transparent animate-spin" />
          <span>Checking setup status...</span>
        </div>
      </div>
    );
  }

  // Once any user exists, admin registration is permanently locked.
  if (statusData?.data && statusData.data.setupRequired === false) {
    return <Navigate to="/login" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      await setupAdmin({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        emailId: emailId.trim(),
        password,
      }).unwrap();

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setErrorMessage(
        err?.data?.message || "Unable to create the community admin account."
      );
    }
  }

  return (
    <AuthLayout
      panelHeading={
        <>
          Set up your{" "}
          <span className="text-team-a-light">community admin.</span>
        </>
      }
      panelSubtitle="Create the first administrator account using your own identity. This setup page locks permanently as soon as your account is created. After signing in, you'll generate invite codes for everyone else."
    >
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-team-a/40 bg-team-a/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-team-a-light">
            <ShieldCheck className="h-3.5 w-3.5" />
            Community Owner
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Create Admin Account
          </h2>
          <p className="text-sm text-ink-muted">
            Create the first account for this Turf Rivalry community.
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="setup-first-name"
                className="block text-xs font-medium text-ink-muted"
              >
                First Name
              </label>
              <input
                id="setup-first-name"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter first name"
                className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="setup-last-name"
                className="block text-xs font-medium text-ink-muted"
              >
                Last Name
              </label>
              <input
                id="setup-last-name"
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter last name"
                className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="setup-email"
              className="block text-xs font-medium text-ink-muted"
            >
              Email Address
            </label>
            <input
              id="setup-email"
              type="email"
              required
              autoComplete="email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="setup-password"
              className="block text-xs font-medium text-ink-muted"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="setup-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 pr-10 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-ink-dim hover:text-ink transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="setup-confirm-password"
              className="block text-xs font-medium text-ink-muted"
            >
              Confirm Password
            </label>
            <input
              id="setup-confirm-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            variant="primary"
            className="w-full"
            disabled={isLoading}
          >
            <span>{isLoading ? "Creating Admin..." : "Create & Enter Turf Rivalry"}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
}
