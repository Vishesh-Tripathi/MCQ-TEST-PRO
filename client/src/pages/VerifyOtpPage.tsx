import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiShield, FiInfo } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { getErrorMessage } from "../utils/getErrorMessage";

interface OtpForm {
  otp: string;
}

export default function VerifyOtpPage() {
  const { verifyOtp, resendOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email;
  const [serverError, setServerError] = useState("");
  const [resendMessage, setResendMessage] = useState("");
  const [resending, setResending] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpForm>();

  if (!email) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 px-4 py-12 dark:from-slate-950 dark:via-slate-950 dark:to-violet-950/40">
        <Card className="w-full max-w-md p-8 text-center">
          <p className="text-slate-600 dark:text-slate-300">Please register first to receive a verification code.</p>
          <Link
            to="/register"
            className="mt-4 inline-block font-semibold text-violet-700 hover:underline dark:text-violet-400"
          >
            Go to sign up
          </Link>
        </Card>
      </div>
    );
  }

  async function onSubmit(data: OtpForm) {
    setServerError("");
    try {
      await verifyOtp(email!, data.otp);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, "Verification failed. Please try again."));
    }
  }

  async function onResend() {
    setServerError("");
    setResendMessage("");
    setResending(true);
    try {
      await resendOtp(email!);
      setResendMessage("A new code has been sent to your email. Please check your spam/junk folder if you don't see it in your inbox.");
    } catch (err) {
      setServerError(getErrorMessage(err, "Could not resend code. Please try again."));
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 px-4 py-12 dark:from-slate-950 dark:via-slate-950 dark:to-violet-950/40">
      <Card className="w-full max-w-md p-8">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Verify your email</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          We sent a 6-digit code to <span className="font-medium text-slate-700 dark:text-slate-300">{email}</span>.
        </p>

        {/* Spam folder reminder */}
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-950/20">
          <FiInfo className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" />
          <p className="text-xs text-blue-700 dark:text-blue-300">
            <strong>Can't find the email?</strong> Check your spam or junk folder. Add our sender to your contacts to avoid this.
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Verification code"
            placeholder="123456"
            inputMode="numeric"
            maxLength={6}
            error={errors.otp?.message}
            {...register("otp", {
              required: "Verification code is required",
              pattern: { value: /^\d{6}$/, message: "Enter the 6-digit code" },
            })}
          />
          {serverError && <p className="text-sm text-rose-600 dark:text-rose-400">{serverError}</p>}
          {resendMessage && (
            <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/20">
              <FiInfo className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <p className="text-sm text-emerald-700 dark:text-emerald-300">{resendMessage}</p>
            </div>
          )}
          <Button type="submit" className="w-full" icon={<FiShield />} loading={isSubmitting}>
            Verify & Continue
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Didn&apos;t get the code?{" "}
          <button
            type="button"
            onClick={onResend}
            disabled={resending}
            className="font-semibold text-violet-700 hover:underline disabled:opacity-60 dark:text-violet-400"
          >
            Resend code
          </button>
        </p>
      </Card>
    </div>
  );
}
