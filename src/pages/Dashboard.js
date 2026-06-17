import React, { useEffect, useState } from 'react';
import { FiTrendingUp, FiUsers, FiCalendar, FiRefreshCw } from "react-icons/fi";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {BASE_URL} from '../config';
const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    currentYearCustomers: 0,
    totalFiled: 0,
    currentYearFiled: 0
  });

  const [yearlyData, setYearlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/admin/stats`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 300000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const yearlyRes = await fetch(`${BASE_URL}/api/admin/chart/yearly-revenue`);
        const yearly = await yearlyRes.json();

        const sortedYearly = (yearly || []).sort(
          (a, b) => parseInt(a.name) - parseInt(b.name)
        );

        setYearlyData(sortedYearly);
      } catch (err) {
        console.error("Error loading chart data:", err);
      }
    };

    fetchChartData();
  }, []);

  const percent = (partial, total) => {
    if (total === 0) return 0;
    return ((partial / total) * 100).toFixed(1);
  };

  return (
    <div className="admin-section">
      <div className="section-header">
        <h2>Dashboard Overview</h2>
        <div className="date-filter">
          <FiCalendar />
          <span>Last 30 days</span>
          <FiRefreshCw className="refresh-icon" onClick={() => window.location.reload()} />
        </div>
      </div>

      <div className="admin-card">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon"><FiUsers /></div>
            <h3>Total Customers</h3>
            <p className="stat-value">{loading ? '...' : `👥 ${stats.totalCustomers}`}</p>
            <p className="stat-change positive"><FiTrendingUp /> +{percent(stats.currentYearCustomers, stats.totalCustomers)}%</p>
            <div className="stat-trend">+{stats.currentYearCustomers} new this year</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FiUsers /></div>
            <h3>Total Tax Returns Filed</h3>
            <p className="stat-value">{loading ? '...' : `📁 ${stats.totalFiled}`}</p>
            <p className="stat-change positive"><FiTrendingUp /> +{percent(stats.totalFiled, stats.totalCustomers)}%</p>
            <div className="stat-trend">Out of {stats.totalCustomers} total</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon"><FiCalendar /></div>
            <h3>Tax Returns This Year</h3>
            <p className="stat-value">{loading ? '...' : `📆 ${stats.currentYearFiled}`}</p>
            <p className="stat-change positive"><FiTrendingUp /> +{percent(stats.currentYearFiled, stats.totalFiled)}%</p>
            <div className="stat-trend">Filed in {new Date().getFullYear()}</div>
          </div>
        </div>

        {/* <div className="charts-container single-chart">
          <div className="chart-card full-width-chart">
            <h3>Yearly Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name"
                  interval={0}
                  angle={-30}
                  textAnchor="end"
                  height={40}
                />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#f39c12" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default DashboardPage;
