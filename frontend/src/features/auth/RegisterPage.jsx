import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Ticket } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { AuthLayout } from "./components/AuthLayout";
import { useRegisterMutation } from "./authApi";

export function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [register, { isLoading }] = useRegisterMutation();

  const [inviteCode, setInviteCode] = useState(
    (searchParams.get("code") || "").toUpperCase()
  );
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
      await register({
        inviteCode: inviteCode.trim().toUpperCase() || undefined,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        emailId: emailId.trim(),
        password,
      }).unwrap();

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setErrorMessage(
        err?.data?.message ||
          "Could not create account. Please verify your invitation code and details."
      );
    }
  }

  return (
    <AuthLayout
      panelHeading={
        <>
          Join the{" "}
          <span className="text-team-a-light">private rivalry.</span>
        </>
      }
      panelSubtitle="Create your Turf Rivalry account. An invitation code is required when joining an existing community."
    >
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Create Account
          </h2>
          <p className="text-sm text-ink-muted">
            The first account becomes the community admin. Everyone else joins with an invitation code.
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
          <div className="space-y-1.5">
            <label
              htmlFor="invite-code"
              className="block text-xs font-medium text-ink-muted"
            >
              Invitation Code
            </label>
            <div className="relative">
              <Ticket className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-team-a-light" />
              <input
                id="invite-code"
                name="inviteCode"
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="TURF-JOIN-2027"
                className="w-full rounded-lg border border-line bg-canvas pl-10 pr-3.5 py-2.5 text-sm font-mono uppercase tracking-wider text-ink placeholder:text-ink-dim placeholder:normal-case placeholder:tracking-normal focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="reg-first-name"
                className="block text-xs font-medium text-ink-muted"
              >
                First Name
              </label>
              <input
                id="reg-first-name"
                name="firstName"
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
                htmlFor="reg-last-name"
                className="block text-xs font-medium text-ink-muted"
              >
                Last Name
              </label>
              <input
                id="reg-last-name"
                name="lastName"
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
              htmlFor="reg-email"
              className="block text-xs font-medium text-ink-muted"
            >
              Email Address
            </label>
            <input
              id="reg-email"
              name="emailId"
              type="email"
              required
              autoComplete="email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              placeholder="arjun.mehta@turfrivalry.com"
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-team-a focus:outline-none focus:ring-1 focus:ring-team-a"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-password"
              className="block text-xs font-medium text-ink-muted"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="reg-password"
                name="password"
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
              htmlFor="reg-confirm-password"
              className="block text-xs font-medium text-ink-muted"
            >
              Confirm Password
            </label>
            <input
              id="reg-confirm-password"
              name="confirmPassword"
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
            <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="border-t border-line pt-5 text-center text-xs text-ink-muted">
          Already a member?{" "}
          <Link
            to="/login"
            className="font-medium text-team-a-light hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
