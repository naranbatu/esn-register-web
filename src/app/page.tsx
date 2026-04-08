"use client";

import { useState, useEffect } from "react";
import { registerUser } from "./actions";

const REGISTERED_KEY = "esn_registered";

export default function RegisterPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "already">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (localStorage.getItem(REGISTERED_KEY) === "true") {
      setStatus("already");
    }
  }, []);

  async function handleSubmit(formData: FormData) {
    if (localStorage.getItem(REGISTERED_KEY) === "true") {
      setStatus("already");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const result = await registerUser(formData);

    if (result.success) {
      localStorage.setItem(REGISTERED_KEY, "true");
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMessage(result.error ?? "Алдаа гарлаа");
    }
  }

  if (status === "already") {
    return (
      <div className="flex flex-1 items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="w-full max-w-md text-center animate-popIn">
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Та бүртгүүлсэн байна
            </h1>
            <p className="text-gray-500 leading-relaxed">
              Энэ төхөөрөмжөөс аль хэдийн бүртгэл хийгдсэн байна. Баярлалаа!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="flex flex-1 items-center justify-center p-6 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="w-full max-w-md text-center animate-popIn">
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-green-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Амжилттай бүртгэгдлээ!
            </h1>
            <p className="text-gray-500 leading-relaxed">
              Таны бүртгэл амжилттай хадгалагдлаа. Баярлалаа!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 items-center justify-center p-6 bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50">
      <div className="w-full max-w-md animate-slideUp">
        <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-white/80" style={{ animation: "pulse-glow 3s ease-in-out infinite" }}>
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-indigo-200">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">ESN Бүртгэл</h1>
            <p className="text-gray-400 mt-1.5 text-sm">Мэдээллээ оруулна уу</p>
          </div>

          <form action={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-600 mb-1.5">
                Нэр
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                minLength={2}
                placeholder="Овог нэр"
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white outline-none transition placeholder:text-gray-300"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-600 mb-1.5">
                Утасны дугаар
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                pattern="\d{8}"
                maxLength={8}
                placeholder="99112233"
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white outline-none transition placeholder:text-gray-300"
              />
            </div>

            {status === "error" && (
              <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm border border-red-100 animate-fadeIn">
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3.5 rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {status === "loading" ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Бүртгэж байна...
                </span>
              ) : (
                "Бүртгүүлэх"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-300 mt-6">ESN Registration System</p>
      </div>
    </div>
  );
}
