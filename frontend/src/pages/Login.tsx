import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { loginSchema, type LoginFormValues } from "../schemas/loginSchema";
import logo from "../assets/logo.png";
import toast from "react-hot-toast";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = (data) => {
    console.log(data);
    toast.success("Welcome back! Logged in successfully.");
    navigate("/");
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-base-200 px-3 py-6 sm:px-4 sm:py-8">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body p-5 sm:p-8">
          <div className="mb-3 flex flex-col items-center text-center sm:mb-4">
            <Link
              to="/"
              className="mb-2 inline-flex items-center gap-2 text-xl font-bold tracking-tight text-primary sm:mb-3"
            >
              <img
                src={logo}
                alt="CineBook logo"
                className="h-7 w-7 shrink-0 object-contain"
              />
              <span>CineBook</span>
            </Link>
            <h2 className="card-title text-xl font-bold sm:text-2xl">
              Welcome Back
            </h2>
            <p className="mt-1 text-xs text-base-content/70 sm:text-sm">
              Sign in to your account to book your favorite movies.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-3.5 sm:space-y-4"
          >
            {/* Email */}
            <div className="form-control w-full">
              <label className="label py-1 sm:py-2" htmlFor="email">
                <span className="label-text font-medium">Email</span>
              </label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={errors.email ? "true" : "false"}
                className={`input input-bordered w-full text-base sm:text-sm ${
                  errors.email ? "input-error" : ""
                }`}
                {...register("email")}
              />
              {errors.email && (
                <label className="label py-1">
                  <span role="alert" className="label-text-alt text-error">
                    {errors.email.message}
                  </span>
                </label>
              )}
            </div>

            {/* Password */}
            <div className="form-control w-full">
              <label className="label py-1 sm:py-2" htmlFor="password">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-invalid={errors.password ? "true" : "false"}
                  className={`input input-bordered w-full pr-11 text-base sm:text-sm ${
                    errors.password ? "input-error" : ""
                  }`}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="btn btn-ghost btn-sm btn-square absolute right-1.5 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <label className="label py-1">
                  <span role="alert" className="label-text-alt text-error">
                    {errors.password.message}
                  </span>
                </label>
              )}
            </div>

            {/* Remember me */}
            <div className="form-control pt-1">
              <label className="label cursor-pointer justify-start gap-2.5 p-0">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary checkbox-sm"
                />
                <span className="label-text">Remember me</span>
              </label>
            </div>

            {/* Login Button */}
            <div className="form-control mt-5 sm:mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full"
              >
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </div>
          </form>

          <p className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="link link-primary font-medium">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
