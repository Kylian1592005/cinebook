import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/registerSchema";
import logo from "../assets/logo.png";
import toast from "react-hot-toast";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterFormValues> = (data) => {
    console.log(data);
    toast.success("Account created successfully! Please log in.");
    navigate("/login");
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
              Create an Account
            </h2>
            <p className="mt-1 text-xs text-base-content/70 sm:text-sm">
              Create your account and start booking your favorite movies.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-3.5 sm:space-y-4"
          >
            {/* Name */}
            <div className="form-control w-full">
              <label className="label py-1 sm:py-2" htmlFor="name">
                <span className="label-text font-medium">Name</span>
              </label>
              <input
                id="name"
                type="text"
                autoCapitalize="words"
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={errors.name ? "true" : "false"}
                className={`input input-bordered w-full text-base sm:text-sm ${
                  errors.name ? "input-error" : ""
                }`}
                {...register("name")}
              />
              {errors.name && (
                <label className="label py-1">
                  <span role="alert" className="label-text-alt text-error">
                    {errors.name.message}
                  </span>
                </label>
              )}
            </div>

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
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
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

            {/* Confirm Password */}
            <div className="form-control w-full">
              <label className="label py-1 sm:py-2" htmlFor="confirmPassword">
                <span className="label-text font-medium">Confirm Password</span>
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  aria-invalid={errors.confirmPassword ? "true" : "false"}
                  className={`input input-bordered w-full pr-11 text-base sm:text-sm ${
                    errors.confirmPassword ? "input-error" : ""
                  }`}
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="btn btn-ghost btn-sm btn-square absolute right-1.5 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-base-content"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <label className="label py-1">
                  <span role="alert" className="label-text-alt text-error">
                    {errors.confirmPassword.message}
                  </span>
                </label>
              )}
            </div>

            {/* Submit Button */}
            <div className="form-control mt-5 sm:mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full"
              >
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </div>
          </form>

          <p className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
