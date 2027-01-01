import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn, Radio } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { AuthLayout } from "./components/AuthLayout";
import { useGetSetupStatusQuery, useLoginMutation } from "./authApi";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [login, { isLoading }] = useLoginMutation();
  const { data: setupStatus } = useGetSetupStatusQuery();

  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const redirectTo = location.state?.from?.pathname || "/dashboard";
  const justRegistered = Boolean(location.state?.registered);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    try {
      await login({ emailId: emailId.trim(), password, rememberMe }).unwrap();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMessage(
        err?.data?.message || "Unable to sign in. Please check your credentials."
      );
    }
  }

  return (
    <AuthLayout>
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Welcome back
          </h2>
          <p className="text-sm text-ink-muted">
            Sign in with your community account to continue.
          </p>
        </div>

        {justRegistered && (
          <div
            role="status"
            className="rounded-lg border border-team-a/40 bg-team-a/10 px-3.5 py-2.5 text-xs text-team-a-light"
          >
            Account created successfully. Sign in to enter Turf Rivalry.
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="login-email"
              className="block text-xs font-medium text-ink-muted"
            >
              Email address
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              placeholder="captain@turfrivalry.com"
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-ink-muted"
              >
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs text-team-a-light hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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

          <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer select-none">
            <input
              type="checkbox"
              name="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-line bg-nav accent-team-a"
            />
            <span>Remember me on this device</span>
          </label>

          <Button
            type="submit"
            size="lg"
            variant="primary"
            className="w-full"
            disabled={isLoading}
          >
            <LogIn className="h-4 w-4" />
            <span>{isLoading ? "Signing in..." : "Sign In"}</span>
          </Button>
        </form>

        <div className="border-t border-line pt-5 space-y-3 text-center text-xs text-ink-muted">
          {setupStatus?.data?.setupRequired && (
            <div className="rounded-xl border border-team-a/30 bg-team-a/5 px-4 py-3 text-left">
              <p className="font-medium text-ink">
                First time setting up Turf Rivalry?
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                Create the first administrator account for your private community.
              </p>
              <Link
                to="/setup"
                className="mt-2 inline-flex font-medium text-team-a-light hover:underline"
              >
                Set up your community <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
          <p>
            Have an invite code?{" "}
            <Link
              to="/invite"
              className="font-medium text-team-a-light hover:underline"
            >
              Join via Invitation
            </Link>
          </p>
          <Link
            to="/live"
            className="hidden lg:inline-flex items-center gap-1.5 text-live hover:underline"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>View Live Score (Guest Access)</span>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
