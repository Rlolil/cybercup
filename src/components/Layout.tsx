import { Shield, Home, Users, Trophy, Mail, UserPlus } from 'lucide-react'
import { Button } from './ui/button'

interface LayoutProps {
  children: React.ReactNode
  currentPage: string
  onNavigate: (page: string) => void
}

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const navItems = [
    { id: 'home', label: 'Ana Səhifə', icon: Home },
    { id: 'teams', label: 'Komandalar', icon: Users },
    { id: 'results', label: 'Nəticələr', icon: Trophy },
    { id: 'contact', label: 'Əlaqə', icon: Mail },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="hidden sm:block text-lg font-semibold text-gray-900">
                CyberTalents
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    currentPage === item.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Right buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('registration')}
              >
                <UserPlus className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Qeydiyyat</span>
              </Button>
              <Button
                size="sm"
                onClick={() => onNavigate('admin')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Admin
              </Button>
            </div>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex gap-2 pb-3 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap text-sm ${
                  currentPage === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 bg-gray-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-semibold">CyberTalents</span>
              </div>
              <p className="text-gray-600 text-sm">
                Gənclərin kibertəhlükəsizlik bacarıqlarını inkişaf etdirən müsabiqə
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Keçidlər</h4>
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className="block text-sm text-gray-600 hover:text-blue-600"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Əlaqə</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>info@cybertalents.az</p>
                <p>+994 12 345 67 89</p>
                <p>Bakı, Azərbaycan</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
            © 2025 CyberTalents Teen Cup
          </div>
        </div>
      </footer>
    </div>
  )
}
