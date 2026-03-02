import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Filters = ({ onFilterChange }) => {
  const [localFilters, setLocalFilters] = useState({});
  const [filterOptions, setFilterOptions] = useState({});

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/filters`);
        setFilterOptions(res.data);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };
    fetchFilterOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...localFilters, [name]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const renderSelect = (name, label) => (
    <select name={name} onChange={handleChange} className="filter">
      <option value="">{label}</option>
      {filterOptions[name]?.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );

  return (
    <div className="filters">
      {renderSelect('end_year', 'End Year')}
      {renderSelect('topic', 'Topic')}
      {renderSelect('sector', 'Sector')}
      {renderSelect('region', 'Region')}
      {renderSelect('pestle', 'PESTLE')}
      {renderSelect('source', 'Source')}
      {renderSelect('swot', 'SWOT')}
      {renderSelect('country', 'Country')}
      {renderSelect('city', 'City')}
    </div>
  );
};

export default Filters;
