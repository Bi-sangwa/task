import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/departments', label: 'Departments', icon: '🏢' },
  { to: '/positions', label: 'Positions', icon: '📋' },
  { to: '/employees', label: 'Employees', icon: '👥' },
]

function NavItem({ item }) {
  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
          isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
        }`
      }
    >
      <span>{item.icon}</span>
      {item.label}
    </NavLink>
  )
}

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-5 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">HRMS</h1>
          <p className="text-sm text-gray-500 mt-1">Human Resource Management</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => <NavItem key={item.to} item={item} />)}
        </nav>
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600 truncate">{user?.UserName}</span>
          <button onClick={() => { logout(); navigate('/login') }} className="text-sm text-red-500 hover:text-red-700 font-medium">Logout</button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}
