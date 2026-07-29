import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useGetLeads } from "@/lib/api-client";
import type { LeadResponse } from "@/lib/api-client";

function getToken() {
  return localStorage.getItem("forge_admin_token") ?? "";
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function exportCSV(leads: LeadResponse[]) {
  const headers = ["ID", "Name", "Email", "Phone", "Program", "Message", "Date"];
  const rows = leads.map((l) => [
    l.id,
    `"${l.name}"`,
    l.email,
    l.phone ?? "",
    l.program ?? "",
    `"${(l.message ?? "").replace(/"/g, '""')}"`,
    l.createdAt,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `forge-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [filterProgram, setFilterProgram] = useState("");
  const token = getToken();

  useEffect(() => {
    if (!token) navigate("/admin");
  }, [token, navigate]);

  const { data: leads, isLoading, isError, refetch } = useGetLeads({
    request: {
      headers: { Authorization: `Bearer ${token}` },
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("forge_admin_token");
    navigate("/admin");
  };

  const programs = leads
    ? [...new Set(leads.map((l) => l.program).filter(Boolean))]
    : [];

  const filtered = (leads ?? []).filter((l) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.program ?? "").toLowerCase().includes(q) ||
      (l.message ?? "").toLowerCase().includes(q);
    const matchesProgram = !filterProgram || l.program === filterProgram;
    return matchesSearch && matchesProgram;
  });

  if (!token) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-display text-xl font-bold uppercase tracking-widest">
            Forge.
          </span>
          <span className="text-white/20 text-xs uppercase tracking-widest hidden sm:block">
            Admin Dashboard
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => refetch()}
            className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="px-8 py-10 max-w-7xl mx-auto">
        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Total Leads", value: leads?.length ?? "—" },
            {
              label: "This Week",
              value: leads
                ? leads.filter((l) => {
                    const d = new Date(l.createdAt);
                    const now = new Date();
                    const diff = (now.getTime() - d.getTime()) / 86400000;
                    return diff <= 7;
                  }).length
                : "—",
            },
            {
              label: "Top Program",
              value: (() => {
                if (!leads?.length) return "—";
                const counts: Record<string, number> = {};
                leads.forEach((l) => {
                  if (l.program) counts[l.program] = (counts[l.program] ?? 0) + 1;
                });
                const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
                return top ? top[0] : "—";
              })(),
            },
            {
              label: "With Phone",
              value: leads ? leads.filter((l) => l.phone).length : "—",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-white/10 p-5 bg-white/[0.02]"
            >
              <p className="text-xs uppercase tracking-widest text-white/30 mb-2">
                {stat.label}
              </p>
              <p className="font-display text-3xl font-bold uppercase tracking-tighter text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="SEARCH NAME, EMAIL, MESSAGE..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent border border-white/10 px-5 py-3 text-white placeholder:text-white/25 focus:outline-none focus:border-white/40 uppercase tracking-widest text-xs transition-colors"
          />
          <select
            value={filterProgram}
            onChange={(e) => setFilterProgram(e.target.value)}
            className="bg-black border border-white/10 px-5 py-3 text-white focus:outline-none focus:border-white/40 uppercase tracking-widest text-xs cursor-pointer"
          >
            <option value="">All Programs</option>
            {programs.map((p) => (
              <option key={p} value={p!}>
                {p}
              </option>
            ))}
          </select>
          {leads && leads.length > 0 && (
            <button
              onClick={() => exportCSV(filtered)}
              className="border border-white/10 px-6 py-3 text-xs uppercase tracking-widest text-white/60 hover:text-white hover:border-white/40 transition-colors whitespace-nowrap"
            >
              Export CSV
            </button>
          )}
        </div>

        {/* Table */}
        {isLoading && (
          <div className="py-24 text-center">
            <p className="text-white/30 uppercase tracking-widest text-xs">
              Loading leads...
            </p>
          </div>
        )}

        {isError && (
          <div className="py-24 text-center border border-white/10">
            <p className="text-red-400 uppercase tracking-widest text-xs mb-4">
              Failed to load leads
            </p>
            <button
              onClick={() => refetch()}
              className="text-xs uppercase tracking-widest text-white/40 hover:text-white underline"
            >
              Try again
            </button>
          </div>
        )}

        {!isLoading && !isError && filtered.length === 0 && (
          <div className="py-24 text-center border border-white/10">
            <p className="text-white/30 uppercase tracking-widest text-xs">
              {search || filterProgram ? "No results match your filter." : "No leads yet."}
            </p>
          </div>
        )}

        {!isLoading && !isError && filtered.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  {["#", "Name", "Email", "Phone", "Program", "Message", "Date"].map(
                    (h) => (
                      <th
                        key={h}
                        className="pb-3 pr-6 text-xs uppercase tracking-widest text-white/30 font-normal"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead, i) => (
                  <tr
                    key={lead.id}
                    className={`border-b border-white/5 transition-colors hover:bg-white/[0.02] ${
                      i % 2 === 0 ? "" : "bg-white/[0.01]"
                    }`}
                  >
                    <td className="py-4 pr-6 text-white/30 text-xs font-mono">
                      {lead.id}
                    </td>
                    <td className="py-4 pr-6 text-white font-medium text-sm">
                      {lead.name}
                    </td>
                    <td className="py-4 pr-6 text-white/70 text-sm">
                      <a
                        href={`mailto:${lead.email}`}
                        className="hover:text-white transition-colors"
                      >
                        {lead.email}
                      </a>
                    </td>
                    <td className="py-4 pr-6 text-white/50 text-sm">
                      {lead.phone ?? <span className="text-white/20">—</span>}
                    </td>
                    <td className="py-4 pr-6">
                      {lead.program ? (
                        <span className="text-xs uppercase tracking-widest border border-white/20 px-2 py-1 text-white/70">
                          {lead.program}
                        </span>
                      ) : (
                        <span className="text-white/20">—</span>
                      )}
                    </td>
                    <td className="py-4 pr-6 text-white/50 text-sm max-w-xs truncate">
                      {lead.message ? (
                        <span title={lead.message}>{lead.message}</span>
                      ) : (
                        <span className="text-white/20">—</span>
                      )}
                    </td>
                    <td className="py-4 text-white/30 text-xs whitespace-nowrap">
                      {formatDate(lead.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-white/20 uppercase tracking-widest">
              Showing {filtered.length} of {leads?.length} leads
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
