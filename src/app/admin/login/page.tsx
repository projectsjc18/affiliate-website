"use client";

import { useState } from "react";

export default function AdminLogin({ searchParams }: { searchParams?: { redirectTo?: string } }) {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData();
    form.append("token", token);

    const res = await fetch("/api/admin/login", { method: "POST", body: form });
    if (res.redirected) {
      window.location.href = res.url;
      return;
    }

    const data = await res.json().catch(() => null);
    setError(data?.error || "Login failed");
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold">Admin login</h1>
      <p className="mt-2 text-zinc-600">Enter the admin token to continue.</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-3">
        <input
          name="token"
          type="password"
          placeholder="Admin token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="rounded border px-3 py-2"
        />

        {error && <div className="text-rose-700">{error}</div>}

        <div>
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </div>
      </form>
    </div>
  );
}
