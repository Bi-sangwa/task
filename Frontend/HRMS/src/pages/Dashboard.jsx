import { useState, useEffect } from 'react'
import api from '../api/axios'

const statusColor = {
  Active: 'bg-green-100 text-green-700',
  Inactive: 'bg-yellow-100 text-yellow-700',
  Terminated: 'bg-red-100 text-red-700',
}

export default function Dashboard() {
  const [stats, setStats] = useState({ e: 0, d: 0, p: 0 })
  const [recent, setRecent] = useState([])

  useEffect(() => {
    Promise.all([
      api.get('/employees'),
      api.get('/departments'),
      api.get('/positions'),
    ]).then(([e, d, p]) => {
      setStats({ e: e.data.length, d: d.data.length, p: p.data.length })
      setRecent(e.data.slice(-5).reverse())
    })
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { l: 'Total Employees', v: stats.e, c: 'bg-blue-500' },
          { l: 'Departments', v: stats.d, c: 'bg-green-500' },
          { l: 'Positions', v: stats.p, c: 'bg-purple-500' },
        ].map((card) => (
          <div key={card.l} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full ${card.c}`} />
            <div>
              <p className="text-sm text-gray-500">{card.l}</p>
              <p className="text-3xl font-bold text-gray-800">{card.v}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-800">Recent Employees</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="text-left px-6 py-3 font-medium">ID</th>
              <th className="text-left px-6 py-3 font-medium">Name</th>
              <th className="text-left px-6 py-3 font-medium">Department</th>
              <th className="text-left px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-8 text-gray-400">No employees yet</td></tr>
            ) : recent.map((emp) => (
              <tr key={emp.EmpID} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-6 py-3 text-gray-800">{emp.EmpID}</td>
                <td className="px-6 py-3 text-gray-800">{emp.EmpFirstName} {emp.EmpLastName}</td>
                <td className="px-6 py-3 text-gray-600">{emp.DepartName}</td>
                <td className="px-6 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor[emp.EmpStatus] || ''}`}>{emp.EmpStatus}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
