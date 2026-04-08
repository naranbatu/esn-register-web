"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface Registration {
  id: number;
  name: string;
  phone: string;
  createdAt: string;
}

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [winners, setWinners] = useState<Registration[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const fetchRegistrations = useCallback(async () => {
    const res = await fetch("/api/registrations");
    if (res.ok) {
      const data = await res.json();
      setRegistrations(data);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchRegistrations();
    }
  }, [isAuthenticated, fetchRegistrations]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === "esn2024admin") {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Нууц үг буруу байна");
    }
  }

  async function drawWinners() {
    if (registrations.length < 15) {
      alert(`Хамгийн багадаа 15 бүртгэл хэрэгтэй. Одоо ${registrations.length} бүртгэл байна.`);
      return;
    }

    setIsDrawing(true);
    setWinners([]);

    const shuffled = [...registrations].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 15);

    for (let i = 0; i < selected.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      setWinners((prev) => [...prev, selected[i]]);
    }

    setIsDrawing(false);
  }

  async function deleteRegistration(id: number) {
    if (!confirm("Энэ бүртгэлийг устгах уу?")) return;

    const res = await fetch("/api/registrations", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      setRegistrations((prev) => prev.filter((r) => r.id !== id));
      setWinners((prev) => prev.filter((w) => w.id !== id));
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100">
        <div className="animate-slideUp">
          <form onSubmit={handleLogin} className="w-full max-w-sm bg-white rounded-3xl shadow-xl p-8 border border-gray-100 space-y-5">
            <div className="text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Админ</h1>
              <p className="text-sm text-gray-400 mt-1">Нэвтрэх нууц үгээ оруулна уу</p>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Нууц үг"
              className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white transition placeholder:text-gray-300"
            />
            {authError && (
              <p className="text-red-500 text-sm text-center animate-fadeIn">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-all active:scale-[0.98]"
            >
              Нэвтрэх
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100">
      <div className="max-w-5xl mx-auto p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-fadeIn">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Бүртгэлүүд</h1>
            <p className="text-sm text-gray-400 mt-1">Нийт {registrations.length} бүртгэл</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/qr"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-gray-600 rounded-xl hover:bg-gray-50 transition text-sm font-medium border border-gray-200 shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              QR код
            </Link>
            <button
              onClick={fetchRegistrations}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-gray-600 rounded-xl hover:bg-gray-50 transition text-sm font-medium border border-gray-200 shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Шинэчлэх
            </button>
            <button
              onClick={drawWinners}
              disabled={isDrawing}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all text-sm font-semibold shadow-lg shadow-amber-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {isDrawing ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Сонгож байна...
                </>
              ) : (
                "15 азтан сонгох"
              )}
            </button>
          </div>
        </div>

        {/* Winners */}
        {winners.length > 0 && (
          <div className="mb-8 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border border-amber-200/60 rounded-2xl p-6 sm:p-8 shadow-sm animate-fadeIn">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-amber-800">Азтанууд</h2>
                <p className="text-sm text-amber-600/70">{winners.length} хүн сонгогдлоо</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {winners.map((w, i) => (
                <div
                  key={w.id}
                  className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-sm border border-amber-100 animate-winnerReveal"
                  style={{ animationDelay: `${i * 50}ms`, animationFillMode: "backwards" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-sm">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{w.name}</div>
                      <div className="text-gray-400 text-xs">{w.phone}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm animate-slideUp">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100">
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">#</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Нэр</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Утас</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Огноо</th>
                <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {registrations.map((r, i) => (
                <tr key={r.id} className="hover:bg-indigo-50/30 transition-colors group">
                  <td className="px-5 py-3.5 text-sm text-gray-300 font-mono">{i + 1}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-gray-900">{r.name}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-500 font-mono">{r.phone}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-400">
                    {new Date(r.createdAt).toLocaleString("mn-MN")}
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <button
                      onClick={() => deleteRegistration(r.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg"
                      title="Устгах"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
              {registrations.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-16 text-center">
                    <div className="text-gray-300">
                      <svg className="w-12 h-12 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <p className="text-sm">Бүртгэл байхгүй байна</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
