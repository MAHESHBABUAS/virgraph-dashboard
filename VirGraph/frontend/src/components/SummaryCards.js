import React from 'react';

const SummaryCards = ({ summary }) => {
  const cards = [
    {
      title: 'Total Records',
      value: summary.totalRecords || 0,
      icon: '📊',
      trend: '+12%',
      trendUp: true,
    },
    {
      title: 'Avg Intensity',
      value: summary.avgIntensity ? summary.avgIntensity.toFixed(2) : 0,
      icon: '⚡',
      trend: '+5.2%',
      trendUp: true,
    },
    {
      title: 'Avg Likelihood',
      value: summary.avgLikelihood ? summary.avgLikelihood.toFixed(2) : 0,
      icon: '🎯',
      trend: '-2.1%',
      trendUp: false,
    },
    {
      title: 'Avg Relevance',
      value: summary.avgRelevance ? summary.avgRelevance.toFixed(2) : 0,
      icon: '📈',
      trend: '+8.7%',
      trendUp: true,
    },
  ];

  return (
    <div className="cards">
      {cards.map((card, index) => (
        <div className="card" key={index}>
          <div className="card-header">
            <span className="card-icon">{card.icon}</span>
            <span className={`card-trend ${card.trendUp ? 'up' : 'down'}`}>
              {card.trend}
            </span>
          </div>
          <h3>{card.title}</h3>
          <p>{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
