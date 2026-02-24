// src/admin/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import "./AdminDashboard.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5050";

// Mock chart data — replace with real API data as needed
const userGrowthData = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 198 },
  { month: "Mar", users: 250 },
  { month: "Apr", users: 310 },
  { month: "May", users: 420 },
  { month: "Jun", users: 530 },
  { month: "Jul", users: 610 },
];

const activityData = [
  { day: "Mon", logins: 40, signups: 8 },
  { day: "Tue", logins: 65, signups: 14 },
  { day: "Wed", logins: 52, signups: 10 },
  { day: "Thu", logins: 78, signups: 18 },
  { day: "Fri", logins: 90, signups: 22 },
  { day: "Sat", logins: 35, signups: 5 },
  { day: "Sun", logins: 28, signups: 4 },
];

const roleData = [
  { name: "Users", value: 85 },
  { name: "Admins", value: 15 },
];

const PIE_COLORS = ["#6366f1", "#f59e0b"];

export default function AdminDashboard() {
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setErr("");
        const res = await axios.get(`${API}/api/admin/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setData(res.data);
      } catch (e) {
        setErr(e?.response?.data?.message || "Failed to load dashboard");
      }
    };
    if (token) load();
  }, [token]);

  if (err) return <div className="admin-error">{err}</div>;
  if (!data) return <div className="admin-loading">Loading...</div>;

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-sub">{data.message}</p>
        </div>
        <div className="admin-badge">Admin Panel</div>
      </div>

      {/* Stat Cards */}
      <div className="admin-cards">
        <div className="admin-card">
          <div className="admin-card-icon admin-card-icon--indigo">👥</div>
          <h3>Total Users</h3>
          <p className="value">{data.stats.totalUsers}</p>
          <span className="admin-card-trend up">↑ 12% this month</span>
        </div>

        <div className="admin-card">
          <div className="admin-card-icon admin-card-icon--amber">🛡️</div>
          <h3>Total Admins</h3>
          <p className="value">{data.stats.totalAdmins}</p>
          <span className="admin-card-trend neutral">No change</span>
        </div>

        <div className="admin-card">
          <div className="admin-card-icon admin-card-icon--emerald">📈</div>
          <h3>Active Today</h3>
          <p className="value">64</p>
          <span className="admin-card-trend up">↑ 5% vs yesterday</span>
        </div>

        <div className="admin-card">
          <div className="admin-card-icon admin-card-icon--rose">🆕</div>
          <h3>New Signups</h3>
          <p className="value">22</p>
          <span className="admin-card-trend up">↑ 8 this week</span>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="admin-charts-row">
        <div className="admin-chart-box admin-chart-box--wide">
          <h2 className="admin-chart-title">User Growth</h2>
          <p className="admin-chart-sub">Monthly registered users</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={userGrowthData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Area type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorUsers)" dot={{ r: 4, fill: "#6366f1" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="admin-chart-box">
          <h2 className="admin-chart-title">Role Breakdown</h2>
          <p className="admin-chart-sub">Users vs Admins</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={roleData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                {roleData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Legend iconType="circle" iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="admin-charts-row">
        <div className="admin-chart-box admin-chart-box--full">
          <h2 className="admin-chart-title">Weekly Activity</h2>
          <p className="admin-chart-sub">Logins and signups per day</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={activityData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
              <Legend iconType="circle" iconSize={10} />
              <Bar dataKey="logins" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="signups" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}