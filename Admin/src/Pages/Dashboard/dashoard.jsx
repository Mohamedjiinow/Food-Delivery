import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import "./dashboard.css";

const Dashboard = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [deliveredOrders, setDeliveredOrders] = useState(0);

  const [totalFoods, setTotalFoods] = useState(0);
  const [orderChartData, setOrderChartData] = useState([]);
  const [foodChartData, setFoodChartData] = useState([]);

  /* ================== ORDERS ================== */
  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${url}/api/order/list`);
      if (res.data.success) {
        const data = res.data.data;
        setOrders(data);

        const delivered = data.filter(o => o.status === "delivered");
        setTotalOrders(data.length);
        setDeliveredOrders(delivered.length);
        setRevenue(
          delivered.reduce((sum, o) => sum + Number(o.amount || 0), 0)
        );

        // Orders Chart
        const map = {};
        data.forEach(order => {
          // Bedel line-kaas una qor sidatan:
const date = order.createdAt ? order.createdAt.split("T")[0] : "Unknown";
          // const date = order.createdAt.split("T")[0];
          if (!map[date]) {
            map[date] = { Revenue: 0, TotalOrders: 0, DeliveredOrders: 0 };
          }
          map[date].Revenue += Number(order.amount || 0);
          map[date].TotalOrders += 1;
          if (order.status === "delivered") map[date].DeliveredOrders += 1;
        });

        setOrderChartData(
          Object.keys(map).sort().map(date => ({ date, ...map[date] }))
        );
      }
    } catch (err) {
      toast.error("Failed to load orders");
    }
  };

  /* ================== FOODS ================== */
  const fetchFoods = async () => {
    try {
      const res = await axios.get(`${url}/api/food/list`);
      if (res.data.success) {
        const foods = res.data.data;
        setTotalFoods(foods.length);

        // Category Chart
        const catMap = {};
        foods.forEach(food => {
          catMap[food.category] = (catMap[food.category] || 0) + 1;
        });

        setFoodChartData(
          Object.keys(catMap).map(cat => ({
            category: cat,
            TotalFoods: catMap[cat],
          }))
        );
      }
    } catch (err) {
      toast.error("Failed to load foods");
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchFoods();
  }, [url]);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Admin Dashboard</h2>

      {/* ================== CARDS ================== */}
      <div className="cards-container">
        <div className="card">
          <h4>Total Revenue</h4>
          <p>${revenue}</p>
        </div>
        <div className="card">
          <h4>Total Orders</h4>
          <p>{totalOrders}</p>
        </div>
        <div className="card">
          <h4>Delivered Orders</h4>
          <p>{deliveredOrders}</p>
        </div>
        <div className="card">
          <h4>Total Foods</h4>
          <p>{totalFoods}</p>
        </div>
      </div>

      {/* ================== ORDERS CHART ================== */}
      <div className="chart-container">
        <h4>Orders & Revenue Over Time</h4>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={orderChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line dataKey="Revenue" stroke="#4f46e5" />
            <Line dataKey="TotalOrders" stroke="#10b981" />
            <Line dataKey="DeliveredOrders" stroke="#f59e0b" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ================== FOODS CHART ================== */}
      <div className="chart-container">
        <h4>Foods by Category</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={foodChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="TotalFoods" fill="#22c55e" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
