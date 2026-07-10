import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiUserPlus } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { getErrorMessage } from "../utils/getErrorMessage";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  async function onSubmit(data: RegisterForm) {
    setServerError("");
    try {
      const email = await registerUser(data.name, data.email, data.password);
      navigate("/verify-otp", { state: { email } });
    } catch (err) {
      setServerError(getErrorMessage(err, "Registration failed. Please try again."));
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 px-4 py-12 dark:from-slate-950 dark:via-slate-950 dark:to-violet-950/40">
      <Card className="w-full max-w-md p-8">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Create your account</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Start practicing in under a minute.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Full name"
            placeholder="Jane Doe"
            error={errors.name?.message}
            {...register("name", { required: "Name is required" })}
          />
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
            placeholder="At least 6 characters"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
            })}
          />
          {serverError && <p className="text-sm text-rose-600 dark:text-rose-400">{serverError}</p>}
          <Button type="submit" className="w-full" icon={<FiUserPlus />} loading={isSubmitting}>
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-violet-700 hover:underline dark:text-violet-400">
            Log in
          </Link>
        </p>
      </Card>
    </div>
  );
}
