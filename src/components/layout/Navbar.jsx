import { Link, useNavigate, useLocation } from 'react-router-dom'
import { HiBriefcase, HiLogout, HiUser } from 'react-icons/hi'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui'

const navLinks = [
  { to: '/', label: 'Dashboard', icon: HiBriefcase },
  { to: '/applications', label: 'Applications', icon: HiBriefcase },
  { to: '/reminders', label: 'Reminders', icon: HiBriefcase },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-indigo-600 font-bold text-lg">
              <HiBriefcase className="h-6 w-6" />
              JobTracker
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/profile" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <HiUser className="h-5 w-5" />
              <span className="hidden sm:inline">{user?.name}</span>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <HiLogout className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
