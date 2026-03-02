import React from 'react';
import { Bar, Line, Doughnut, Radar, PolarArea, Scatter } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

const Charts = ({ data }) => {
  // Enhanced color schemes with gradients
  const vibrantColors = [
    'rgba(102, 126, 234, 0.9)',
    'rgba(156, 39, 176, 0.9)',
    'rgba(76, 175, 80, 0.9)',
    'rgba(255, 152, 0, 0.9)',
    'rgba(244, 67, 54, 0.9)',
    'rgba(0, 188, 212, 0.9)',
    'rgba(255, 193, 7, 0.9)',
    'rgba(121, 85, 72, 0.9)',
    'rgba(96, 125, 139, 0.9)',
    'rgba(139, 195, 74, 0.9)',
  ];

  const vibrantBorderColors = [
    'rgba(102, 126, 234, 1)',
    'rgba(156, 39, 176, 1)',
    'rgba(76, 175, 80, 1)',
    'rgba(255, 152, 0, 1)',
    'rgba(244, 67, 54, 1)',
    'rgba(0, 188, 212, 1)',
    'rgba(255, 193, 7, 1)',
    'rgba(121, 85, 72, 1)',
    'rgba(96, 125, 139, 1)',
    'rgba(139, 195, 74, 1)',
  ];

  // Prepare data for charts
  // Aggregate data for charts
  const aggregateBy = (key) => {
    const counts = {};
    data.forEach(item => {
      const value = item[key] || 'Unknown';
      counts[value] = (counts[value] || 0) + 1;
    });
    return {
      labels: Object.keys(counts),
      data: Object.values(counts)
    };
  };

  // Intensity — Bar Chart
  const intensityData = aggregateBy('intensity');
  const intensityChartData = {
    labels: intensityData.labels,
    datasets: [{
      label: 'Intensity',
      data: intensityData.data,
      backgroundColor: vibrantColors.slice(0, intensityData.labels.length),
      borderColor: vibrantBorderColors.slice(0, intensityData.labels.length),
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
      hoverBackgroundColor: vibrantColors.slice(0, intensityData.labels.length).map(color => color.replace('0.9', '1')),
      hoverBorderColor: vibrantBorderColors.slice(0, intensityData.labels.length),
      hoverBorderWidth: 3,
    }],
  };

  // Likelihood — Horizontal Bar Chart
  const likelihoodData = aggregateBy('likelihood');
  const likelihoodChartData = {
    labels: likelihoodData.labels,
    datasets: [{
      label: 'Likelihood',
      data: likelihoodData.data,
      backgroundColor: vibrantColors.slice(0, likelihoodData.labels.length),
      borderColor: vibrantBorderColors.slice(0, likelihoodData.labels.length),
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
      hoverBackgroundColor: vibrantColors.slice(0, likelihoodData.labels.length).map(color => color.replace('0.9', '1')),
      hoverBorderColor: vibrantBorderColors.slice(0, likelihoodData.labels.length),
      hoverBorderWidth: 3,
    }],
  };

  // Relevance — Line Chart
  const relevanceData = aggregateBy('relevance');
  const relevanceChartData = {
    labels: relevanceData.labels,
    datasets: [{
      label: 'Relevance',
      data: relevanceData.data,
      borderColor: vibrantBorderColors[2],
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: vibrantBorderColors[2],
      pointBorderColor: '#fff',
      pointBorderWidth: 3,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointHoverBackgroundColor: vibrantBorderColors[2],
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 4,
    }],
  };

  // Year — Radar Chart (Count by Year)
  const yearData = aggregateBy('end_year');
  const yearChartData = {
    labels: yearData.labels,
    datasets: [{
      label: 'Yearly Data Count',
      data: yearData.data,
      backgroundColor: 'rgba(255, 152, 0, 0.2)',
      borderColor: vibrantBorderColors[3],
      borderWidth: 2,
      pointBackgroundColor: vibrantBorderColors[3],
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
      pointHoverBackgroundColor: vibrantBorderColors[3],
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 3,
    }],
  };

  // Country — Doughnut Chart
  const countryData = aggregateBy('country');
  const countryChartData = {
    labels: countryData.labels,
    datasets: [{
      label: 'Country',
      data: countryData.data,
      backgroundColor: vibrantColors.slice(0, countryData.labels.length),
      borderColor: vibrantBorderColors.slice(0, countryData.labels.length),
      borderWidth: 2,
      hoverBackgroundColor: vibrantColors.slice(0, countryData.labels.length).map(color => color.replace('0.9', '1')),
      hoverBorderWidth: 3,
    }],
  };

  // Topic — Polar Area Chart
  const topicData = aggregateBy('topic');
  const topicChartData = {
    labels: topicData.labels,
    datasets: [{
      label: 'Topic',
      data: topicData.data,
      backgroundColor: vibrantColors.slice(0, topicData.labels.length),
      borderColor: vibrantBorderColors.slice(0, topicData.labels.length),
      borderWidth: 2,
      hoverBackgroundColor: vibrantColors.slice(0, topicData.labels.length).map(color => color.replace('0.9', '1')),
      hoverBorderWidth: 3,
    }],
  };

  // Region — Area Chart
  const regionData = aggregateBy('region');
  const regionChartData = {
    labels: regionData.labels,
    datasets: [{
      label: 'Region',
      data: regionData.data,
      borderColor: vibrantBorderColors[5],
      backgroundColor: 'rgba(0, 188, 212, 0.2)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: vibrantBorderColors[5],
      pointBorderColor: '#fff',
      pointBorderWidth: 3,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointHoverBackgroundColor: vibrantBorderColors[5],
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 4,
    }],
  };

  // City — Scatter Chart
  const cityData = aggregateBy('city');
  const cityChartData = {
    datasets: [{
      label: 'City Data Scatter',
      data: cityData.labels.map((label, index) => ({
        x: index + 1,
        y: cityData.data[index],
        label: label,
      })),
      backgroundColor: vibrantColors[6],
      borderColor: vibrantBorderColors[6],
      borderWidth: 2,
      pointRadius: 8,
      pointHoverRadius: 10,
      pointHoverBackgroundColor: vibrantBorderColors[6],
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 3,
    }],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '500',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart',
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  const horizontalBarOptions = {
    ...barOptions,
    indexAxis: 'y',
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '500',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(76, 175, 80, 1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart',
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '500',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 152, 0, 1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
        },
        pointLabels: {
          font: {
            size: 11,
          },
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart',
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 11,
            weight: '500',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(244, 67, 54, 1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      },
      datalabels: {
        formatter: (value, ctx) => {
          const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
          if (total === 0) return '0%';
          const percentage = ((value / total) * 100).toFixed(1);
          return percentage + '%';
        },
        color: '#fff',
        font: {
          weight: 'bold',
          size: 14,
        },
        anchor: 'center',
        align: 'center',
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart',
      animateRotate: true,
      animateScale: true,
    },
    cutout: '60%',
  };

  const polarAreaOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 11,
            weight: '500',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(0, 188, 212, 1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
        },
        pointLabels: {
          font: {
            size: 11,
          },
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart',
    },
  };

  const areaOptions = {
    ...lineOptions,
    plugins: {
      ...lineOptions.plugins,
      tooltip: {
        ...lineOptions.plugins.tooltip,
        borderColor: 'rgba(0, 188, 212, 1)',
      },
    },
  };

  const scatterOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '500',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 193, 7, 1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: (context) => {
            return `${context.raw.label}: ${context.parsed.y}`;
          },
        },
      },
    },
    scales: {
      x: {
        type: 'linear',
        position: 'bottom',
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeInOutQuart',
    },
  };

  if (!data || data.length === 0) {
    return <div className="charts"><div className="chart-container"><p>No data available</p></div></div>;
  }

  return (
    <div className="charts">
      <div className="chart-container">
        <h3>Intensity Overview</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Bar data={intensityChartData} options={barOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>Likelihood Distribution</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Bar data={likelihoodChartData} options={horizontalBarOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>Relevance Trends</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Line data={relevanceChartData} options={lineOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>Yearly Data Count</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Radar data={yearChartData} options={radarOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>Country Breakdown</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Doughnut data={countryChartData} options={doughnutOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>Topic Trends</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <PolarArea data={topicChartData} options={polarAreaOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>Regional Insights</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Line data={regionChartData} options={areaOptions} />
        </div>
      </div>
      <div className="chart-container">
        <h3>City Data Scatter</h3>
        <div style={{ height: '400px', position: 'relative' }}>
          <Scatter data={cityChartData} options={scatterOptions} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
