"use client";

import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";

export default function QRPage() {
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  const registerUrl = baseUrl || "https://your-domain.com";

  return (
    <div className="flex flex-1 items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100">
      <div className="text-center animate-slideUp">
        <div className="bg-white rounded-3xl shadow-xl p-10 sm:p-14 border border-gray-100">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">QR Код</h1>
            <p className="text-gray-400 mt-2 text-sm">Уншуулж бүртгүүлнэ үү</p>
          </div>

          <div className="inline-block bg-white p-6 rounded-2xl border-2 border-dashed border-gray-200">
            <QRCodeSVG
              value={registerUrl}
              size={280}
              level="H"
              includeMargin
            />
          </div>

          <p className="mt-6 text-xs text-gray-300 break-all max-w-xs mx-auto font-mono">{registerUrl}</p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-600 bg-gray-50 rounded-xl hover:bg-gray-100 transition border border-gray-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Админ руу буцах
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
