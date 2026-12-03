import Link from "next/link";
import { api, API_BASE } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  let isConnected = true;
  let data;
  try {
    const res = await fetch(`${API_BASE}/requests`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (e) {
    isConnected = false;
    data = {
      counters: { total: 0, draft: 0, needs_documents: 0, submitted: 0, approved: 0, action_required: 0 },
      requests: []
    };
  }

  const { counters, requests } = data;

  return (
    <div className="space-y-8">
      {/* Alert Banner if backend is not reachable on Vercel */}
      {!isConnected && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-md shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-amber-800">
                Backend Connection Not Configured
              </h3>
              <div className="mt-1 text-sm text-amber-700">
                <p>
                  The frontend is currently targeting: <code className="bg-amber-100 px-1 rounded font-mono">{API_BASE}</code>
                </p>
                <p className="mt-1">
                  To connect your live backend on Vercel:
                  <br />
                  1. Deploy your FastAPI backend to <strong>Railway</strong> (or Render).
                  <br />
                  2. In Vercel Project Settings ➔ <strong>Environment Variables</strong>, add: <code className="bg-amber-100 px-1 rounded font-mono">NEXT_PUBLIC_API_URL = https://your-backend.up.railway.app/api/v1</code>
                  <br />
                  3. Click <strong>Redeploy</strong> in Vercel.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Dashboard</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            API Endpoint: <span className="font-mono">{API_BASE}</span>
          </p>
        </div>
        <Link 
          href="/requests/new" 
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors shadow-sm"
        >
          + New Authorization Request
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Total", count: counters.total, color: "bg-slate-100" },
          { label: "Draft", count: counters.draft, color: "bg-slate-100" },
          { label: "Needs Documents", count: counters.needs_documents, color: "bg-amber-50" },
          { label: "Submitted", count: counters.submitted, color: "bg-blue-50" },
          { label: "Approved", count: counters.approved, color: "bg-green-50" },
          { label: "Action Required", count: counters.action_required, color: "bg-red-50" },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-lg border border-slate-200 ${stat.color}`}>
            <div className="text-sm font-medium text-slate-600">{stat.label}</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{stat.count}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Patient</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Payer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Service</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Updated</th>
              <th className="px-6 py-3 relative">
                <span className="sr-only">View</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {requests.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <svg className="w-10 h-10 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-base font-medium text-slate-700">No authorization requests found</p>
                    <p className="text-sm text-slate-500 mt-1">
                      {isConnected 
                        ? "Click '+ New Authorization Request' above to start your first case." 
                        : "Connect your live backend API to load active prior authorization requests."}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              requests.map((req: any) => (
                <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{req.patient_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{req.payer_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{req.service_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      req.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                      req.status === 'ACTION_REQUIRED' ? 'bg-red-100 text-red-800' :
                      req.status === 'READY_FOR_SUBMISSION' ? 'bg-emerald-100 text-emerald-800' :
                      req.status === 'NEEDS_DOCUMENTS' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {new Date(req.updated_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link href={`/requests/${req.id}`} className="text-blue-600 hover:text-blue-900 font-semibold">
                      View Request →
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
