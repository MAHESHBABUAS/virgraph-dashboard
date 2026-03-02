import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Filters from './Filters';

const Reports = () => {
  const [data, setData] = useState([]);
  // const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchData = async (queryParams = {}) => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/data`, { params: queryParams });
      setData(res.data);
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

  const handleFilterChange = (newFilters) => {
    // setFilters(newFilters);
    fetchData(newFilters);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="reports-page">
      <h1>Reports</h1>
      <Filters onFilterChange={handleFilterChange} />
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>End Year</th>
              <th>Topic</th>
              <th>Sector</th>
              <th>Region</th>
              <th>PESTLE</th>
              <th>Source</th>
              <th>SWOT</th>
              <th>Country</th>
              <th>City</th>
              <th>Intensity</th>
              <th>Likelihood</th>
              <th>Relevance</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={index}>
                <td>{item.end_year}</td>
                <td>{item.topic}</td>
                <td>{item.sector}</td>
                <td>{item.region}</td>
                <td>{item.pestle}</td>
                <td>{item.source}</td>
                <td>{item.swot}</td>
                <td>{item.country}</td>
                <td>{item.city}</td>
                <td>{item.intensity}</td>
                <td>{item.likelihood}</td>
                <td>{item.relevance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Reports;
