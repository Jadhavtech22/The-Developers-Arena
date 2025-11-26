import React from 'react'
import Card from '../components/Card'
import Chart from '../components/Chart'
import Table from '../components/Table'
import { cardsData, chartData, usersData } from '../data'


export default function Dashboard() {
return (
<section aria-labelledby="dashboard-heading">
<h1 id="dashboard-heading" className="page-title">Dashboard</h1>


<section className="cards-grid" aria-label="Quick stats">
{cardsData.map(c => (
<Card key={c.id} title={c.title} value={c.value} />
))}
</section>


<section className="charts-section">
<div className="chart-card">
<h2 className="chart-title">Sales (Last 6 months)</h2>
<Chart data={chartData} />
</div>


<div className="users-table-card">
<h2 className="chart-title">Latest Users</h2>
<Table data={usersData} />
</div>
</section>
</section>
)
}