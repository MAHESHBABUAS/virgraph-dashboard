import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import SummaryCards from './SummaryCards';
import Charts from './Charts';
import Filters from './Filters';

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({});
  // const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async (queryParams = {}) => {
    setLoading(true);
    try {
      const [dataRes, summaryRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/api/data`, { params: queryParams }),
        axios.get(`${process.env.REACT_APP_API_URL}/api/summary`, { params: queryParams })
      ]);
      setData(dataRes.data);
      setSummary(summaryRes.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Prevent infinite re-renders by ensuring stable dependencies
  const handleFilterChange = useCallback((newFilters) => {
    fetchData(newFilters);
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard">
      <h1>VirGraph Dashboard</h1>
      <Filters onFilterChange={handleFilterChange} />
      <SummaryCards summary={summary} />
      <Charts data={data} />
    </div>
  );
};

export default Dashboard;
