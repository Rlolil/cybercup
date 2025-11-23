import { useState, useEffect } from 'react'
import { Users, MapPin, Search } from 'lucide-react'
import { Input } from './ui/input'
import { teamApi } from '../utils/api'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface Team {
  id: string
  name: string
  region: string
  logo: string | null
  status: string
  email: string
}

interface TeamsPageProps {
  onTeamClick: (teamId: string) => void
}

export function TeamsPage({ onTeamClick }: TeamsPageProps) {
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadTeams()
  }, [])

  const loadTeams = async () => {
    try {
      const data = await teamApi.getAll()
      setTeams(data.teams || [])
    } catch (error) {
      console.error('Error loading teams:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.region.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Yüklənir...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-4">Komandalar</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          CyberTalents Teen Cup müsabiqəsində iştirak edən komandalar
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Komanda və ya region axtar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <p className="text-sm text-gray-500 mt-2 text-center">
          {filteredTeams.length} komanda
        </p>
      </div>

      {/* Teams Grid */}
      {filteredTeams.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">Komanda tapılmadı</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => (
            <button
              key={team.id}
              onClick={() => onTeamClick(team.id)}
              className="card p-6 text-left"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                  {team.logo ? (
                    <ImageWithFallback
                      src={team.logo}
                      alt={team.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Users className="w-7 h-7 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg truncate">{team.name}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{team.region}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs ${
                  team.status === 'Finalçı'
                    ? 'bg-yellow-100 text-yellow-700'
                    : team.status === 'Seçilib'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {team.status}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
