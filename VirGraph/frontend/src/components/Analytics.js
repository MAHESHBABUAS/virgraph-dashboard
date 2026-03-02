import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement);

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/data`);
        setData(res.data);
      } catch (err) {
        setError('Failed to fetch data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  // Analytics-specific charts: Sector distribution, PESTLE analysis, SWOT analysis
  const sectorCounts = {};
  const pestleCounts = {};
  const swotCounts = {};

  data.forEach(d => {
    if (d.sector) sectorCounts[d.sector] = (sectorCounts[d.sector] || 0) + 1;
    if (d.pestle) pestleCounts[d.pestle] = (pestleCounts[d.pestle] || 0) + 1;
    if (d.swot) swotCounts[d.swot] = (swotCounts[d.swot] || 0) + 1;
  });

  const sectorData = {
    labels: Object.keys(sectorCounts),
    datasets: [{
      label: 'Sector Distribution',
      data: Object.values(sectorCounts),
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
    }]
  };

  const pestleData = {
    labels: Object.keys(pestleCounts),
    datasets: [{
      label: 'PESTLE Analysis',
      data: Object.values(pestleCounts),
      borderColor: '#36A2EB',
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
      fill: true
    }]
  };

  const swotData = {
    labels: Object.keys(swotCounts),
    datasets: [{
      label: 'SWOT Analysis',
      data: Object.values(swotCounts),
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0']
    }]
  };

  return (
    <div className="analytics-page">
      <h1>VirGraph Analytics</h1>
      <div className="charts" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px'}}>
        <div className="chart-container" style={{background: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
          <h3 style={{margin: '0 0 10px 0', fontSize: '16px'}}>Sector Distribution</h3>
          <div style={{height: '250px'}}>
            <Bar data={sectorData} options={{maintainAspectRatio: false, responsive: true}} />
          </div>
        </div>
        <div className="chart-container" style={{background: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
          <h3 style={{margin: '0 0 10px 0', fontSize: '16px'}}>PESTLE Analysis</h3>
          <div style={{height: '250px'}}>
            <Line data={pestleData} options={{maintainAspectRatio: false, responsive: true}} />
          </div>
        </div>
        <div className="chart-container" style={{background: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
          <h3 style={{margin: '0 0 10px 0', fontSize: '16px'}}>SWOT Analysis</h3>
          <div style={{height: '250px'}}>
            <Doughnut data={swotData} options={{maintainAspectRatio: false, responsive: true}} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
