const incidents = $input.all().map(item => item.json);

// groups
const byYear = {};
const byIndustry = {};
const byAttackType = {};
const byActorType = {};
const byMotive = {};

incidents.forEach(inc => {
  const year = inc.year;
  if (!byYear[year]) byYear[year] = 0;
  byYear[year]++;
  
  const industry = inc.industry || 'Unknown';
  byIndustry[industry] = (byIndustry[industry] || 0) + 1;
  
  const attack = inc.event_subtype || 'Unknown';
  byAttackType[attack] = (byAttackType[attack] || 0) + 1;
  
  const actor = inc.actor_type || 'Unknown';
  byActorType[actor] = (byActorType[actor] || 0) + 1;
  
  const motive = inc.motive || 'Unknown';
  byMotive[motive] = (byMotive[motive] || 0) + 1;
});

// Yearly stats
const yearlyStats = Object.entries(byYear)
  .sort((a, b) => a[0] - b[0])
  .map(([year, count]) => ({ year, incidents: count }));

// YoY growth
const yoyGrowth = [];
for (let i = 1; i < yearlyStats.length; i++) {
  const growth = ((yearlyStats[i].incidents - yearlyStats[i-1].incidents) / yearlyStats[i-1].incidents * 100).toFixed(1);
  yoyGrowth.push({
    year: yearlyStats[i].year,
    growth_percent: growth
  });
}

const years = Object.keys(byYear).map(y => parseInt(y));
const minYear = Math.min(...years);
const maxYear = Math.max(...years);

return [{
  json: {
    summary: {
      total_incidents: incidents.length,
      date_range: `${minYear} - ${maxYear}`,
      country: "United States"
    },
    
    yearly_trends: yearlyStats,
    year_over_year_growth: yoyGrowth,
    
    top_industries: Object.entries(byIndustry)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ 
        industry: name, 
        incidents: count,
        percentage: ((count / incidents.length) * 100).toFixed(1) + '%'
      })),
    
    top_attack_types: Object.entries(byAttackType)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ 
        attack_type: name, 
        incidents: count,
        percentage: ((count / incidents.length) * 100).toFixed(1) + '%'
      })),
    
    actor_breakdown: Object.entries(byActorType)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ 
        actor_type: name, 
        incidents: count,
        percentage: ((count / incidents.length) * 100).toFixed(1) + '%'
      })),
    
    motive_breakdown: Object.entries(byMotive)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ 
        motive: name, 
        incidents: count,
        percentage: ((count / incidents.length) * 100).toFixed(1) + '%'
      }))
  }
}];