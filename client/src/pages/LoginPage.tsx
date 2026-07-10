import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { FiLogIn } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { getErrorMessage } from "../utils/getErrorMessage";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  async function onSubmit(data: LoginForm) {
    setServerError("");
    try {
      await login(data.email, data.password);
      const redirectTo = (location.state as { from?: string } | null)?.from || "/dashboard";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, "Login failed. Please try again."));
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 px-4 py-12 dark:from-slate-950 dark:via-slate-950 dark:to-violet-950/40">
      <Card className="w-full max-w-md p-8">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Log in to continue practicing.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />
          <Input
            label="Password"
            type="password"
            placeholder="********"
            error={errors.password?.message}
            {...register("password", { required: "Password is required" })}
          />
          {serverError && <p className="text-sm text-rose-600 dark:text-rose-400">{serverError}</p>}
          <Button type="submit" className="w-full" icon={<FiLogIn />} loading={isSubmitting}>
            Log In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-violet-700 hover:underline dark:text-violet-400">
            Sign up
          </Link>
        </p>
      </Card>
    </div>
  );
}
