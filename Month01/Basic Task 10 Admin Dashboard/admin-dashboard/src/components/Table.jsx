import React from 'react'
import '../styles/table.css'


export default function Table({ data = [] }) {
return (
<table className="users-table">
<caption className="sr-only">Latest users</caption>
<thead>
<tr>
<th scope="col">Name</th>
<th scope="col">Email</th>
<th scope="col">Role</th>
<th scope="col">Status</th>
</tr>
</thead>
<tbody>
{data.map(u => (
<tr key={u.id}>
<td>{u.name}</td>
<td>{u.email}</td>
<td>{u.role}</td>
<td>
<span className={`status ${u.status === 'Active' ? 'active' : 'inactive'}`}>{u.status}</span>
</td>
</tr>
))}
</tbody>
</table>
)
}