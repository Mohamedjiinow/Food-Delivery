import React, { useEffect, useState } from "react";
import axios from "axios";
import { DollarSign, ShoppingCart, Package, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import "./Report.css";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

const Report = ({ url }) => {
  // 1. Initial state ka dhig object faaruq ah halkii uu null ka noqon lahaa
  const [data, setData] = useState({
    totalRevenue: 0,
    orderCount: 0,
    userCount: 0,
    foodCount: 0,
    statusData: [],
    categoryData: [],
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/api/order/dashboard-stats`);
      if (response.data.success) {
        setData(response.data.stats);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <div className="loading">Soo rarista xogta...</div>;

  return (
    <div className="report-container">
      <div className="report-header">
        <h2>Business Analytics</h2>
        <button onClick={loadData} className="refresh-btn">Update Stats</button>
      </div>

      <div className="stats-grid">
        {/* 2. Isticmaal data?.totalRevenue (Optional Chaining) si uusan u crash gareyn */}
        <StatBox title="Revenue" value={`$${data?.totalRevenue || 0}`} icon={<DollarSign/>} color="green" />
        <StatBox title="Orders" value={data?.orderCount || 0} icon={<ShoppingCart/>} color="blue" />
        <StatBox title="Users" value={data?.userCount || 0} icon={<Users/>} color="purple" />
        <StatBox title="Menu Items" value={data?.foodCount || 0} icon={<Package/>} color="orange" />
      </div>

      <div className="charts-grid">
        <div className="chart-box">
          <h3>Order Pipeline</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data?.statusData || []}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Stock by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={data?.categoryData || []} dataKey="value" nameKey="name" outerRadius={80}>
                {(data?.categoryData || []).map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ title, value, icon, color }) => (
  <div className={`stat-box ${color}`}>
    <div className="icon">{icon}</div>
    <div className="info">
      <p>{title}</p>
      <h4>{value}</h4>
    </div>
  </div>
);

export default Report;