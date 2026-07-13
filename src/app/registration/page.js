"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { clearAuthError, registerUser } from "@/redux/features/auth/authSlice";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { loading: isLoading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [repeatPassword, setRepeatPassword] = useState("");

  const [agreed, setAgreed] = useState(true);

  const [localError, setLocalError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      dispatch(clearAuthError());
    }

    if (localError) {
      setLocalError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLocalError("");
    dispatch(clearAuthError());

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setLocalError("First name and last name are required");
      return;
    }

    if (!emailRegex.test(formData.email.trim())) {
      setLocalError("Please enter a valid email address");
      return;
    }

    if (formData.password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }

    if (!repeatPassword) {
      setLocalError("Please enter repeat password");
      return;
    }

    if (formData.password !== repeatPassword) {
      setLocalError("Password and repeat password do not match");
      return;
    }

    if (!agreed) {
      setLocalError("Please agree to the terms & conditions");
      return;
    }

    try {
      await dispatch(
        registerUser({
          ...formData,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim().toLowerCase(),
        }),
      ).unwrap();

      router.replace("/feed");
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F0F2F5] px-4 py-12 lg:py-[100px]">
      <Image
        src="/assets/images/shape1.svg"
        alt=""
        width={200}
        height={300}
        className="absolute top-0 left-0 hidden lg:block"
      />

      <Image
        src="/assets/images/shape2.svg"
        alt=""
        width={450}
        height={450}
        className="absolute top-0 right-5 hidden lg:block"
      />

      <Image
        src="/assets/images/shape3.svg"
        alt=""
        width={494}
        height={300}
        className="absolute right-[327px] bottom-0 hidden xl:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Image
              src="/assets/images/registration.png"
              alt="Registration"
              width={633}
              height={600}
              priority
              className="mx-auto h-auto w-full max-w-[633px]"
            />
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-md bg-white p-6 sm:p-8 xl:p-12">
              <Image
                src="/assets/images/logo.svg"
                alt="Buddy Script"
                width={161}
                height={50}
                priority
                className="mx-auto mb-7"
              />

              <p className="mb-2 text-center text-base text-[#2D3748]">
                Get Started Now
              </p>

              <h1 className="mb-[50px] text-center text-[28px] font-medium text-[#312000]">
                Registration
              </h1>

              <button
                type="button"
                disabled
                className="mb-10 flex h-12 w-full cursor-not-allowed items-center justify-center rounded-md border border-[#F0F2F5] opacity-70"
              >
                <Image
                  src="/assets/images/google.svg"
                  alt="Google"
                  width={20}
                  height={20}
                  className="mr-2"
                />

                <span>Register with google</span>
              </button>

              <div className="mb-10 flex items-center gap-4">
                <div className="h-px flex-1 bg-[#DFDFDF]" />

                <span className="text-sm text-[#C4C4C4]">Or</span>

                <div className="h-px flex-1 bg-[#DFDFDF]" />
              </div>

              {(localError || error) && (
                <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
                  {localError || error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="text-[#4A5568]">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-2 block font-medium"
                    >
                      First Name
                    </label>

                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                      autoComplete="given-name"
                      className="h-12 w-full rounded-md border border-[#F5F5F5] px-4 outline-none focus:border-[#1890FF]"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-2 block font-medium"
                    >
                      Last Name
                    </label>

                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      autoComplete="family-name"
                      className="h-12 w-full rounded-md border border-[#F5F5F5] px-4 outline-none focus:border-[#1890FF]"
                      required
                    />
                  </div>
                </div>

                <div className="mt-3.5">
                  <label htmlFor="email" className="mb-2 block font-medium">
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className="h-12 w-full rounded-md border border-[#F5F5F5] px-4 outline-none focus:border-[#1890FF] text-black"
                    required
                  />
                </div>

                <div className="mt-3.5">
                  <label htmlFor="password" className="mb-2 block font-medium">
                    Password
                  </label>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={6}
                    className="h-12 w-full rounded-md border border-[#F5F5F5] px-4 text-black outline-none focus:border-[#1890FF]"
                    required
                  />
                </div>

                <div className="mt-3.5">
                  <label
                    htmlFor="repeatPassword"
                    className="mb-2 block font-medium"
                  >
                    Repeat Password
                  </label>

                  <input
                    id="repeatPassword"
                    type="password"
                    value={repeatPassword}
                    onChange={(e) => {
                      setRepeatPassword(e.target.value);

                      if (localError) {
                        setLocalError("");
                      }
                    }}
                    autoComplete="new-password"
                    minLength={6}
                    className="h-12 w-full rounded-md border border-[#F5F5F5] px-4 text-black outline-none focus:border-[#1890FF]"
                    required
                  />
                </div>

                <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-[#2D3748]">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);

                      if (localError) {
                        setLocalError("");
                      }
                    }}
                    className="h-4 w-4 accent-[#1890FF]"
                  />
                  I agree to terms & conditions
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-10 mb-[60px] w-full rounded-md bg-[#1890FF] px-6 py-3 font-medium text-white transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? "Creating account..." : "Register now"}
                </button>
              </form>

              <p className="text-center text-sm text-[#767676]">
                Already have an account?{" "}
                <Link href="/login" className="text-[#1890FF]">
                  Login now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
