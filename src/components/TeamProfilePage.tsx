import { useState, useEffect } from 'react'
import { ArrowLeft, Users, MapPin, Mail, Phone, User, Trophy } from 'lucide-react'
import { Button } from './ui/button'
import { teamApi } from '../utils/api'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface TeamProfilePageProps {
  teamId: string
  onBack: () => void
}

export function TeamProfilePage({ teamId, onBack }: TeamProfilePageProps) {
  const [team, setTeam] = useState<any>(null)
  const [members, setMembers] = useState<any[]>([])
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTeamData()
  }, [teamId])

  const loadTeamData = async () => {
    try {
      const data = await teamApi.getById(teamId)
      setTeam(data.team)
      setMembers(data.members || [])
      setResults(data.results)
    } catch (error) {
      console.error('Error loading team:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-3 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (!team) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">Komanda tapılmadı</p>
        <Button onClick={onBack}>Geri</Button>
      </div>
    )
  }

  const stages = [
    { name: 'Onlayn Seçim', data: results?.stage1 },
    { name: 'Əyani İmtahan', data: results?.stage2 },
    { name: 'Praktiki Yarış', data: results?.stage3 }
  ]

  return (
    <div className="space-y-8 fade-in">
      <Button variant="ghost" onClick={onBack}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Komandalar
      </Button>

      {/* Team Header */}
      <div className="card p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0">
            {team.logo ? (
              <ImageWithFallback
                src={team.logo}
                alt={team.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Users className="w-10 h-10 text-gray-400" />
            )}
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h1 className="text-3xl">{team.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm ${
                team.status === 'Finalçı'
                  ? 'bg-yellow-100 text-yellow-700'
                  : team.status === 'Seçilib'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {team.status}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span>{team.region}</span>
              </div>
              {team.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span>{team.email}</span>
                </div>
              )}
            </div>
          </div>

          {results && (
            <div className="card p-6 text-center bg-blue-50 border-blue-100">
              <Trophy className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-semibold text-gray-900 mb-1">
                {results.totalScore}
              </div>
              <div className="text-sm text-gray-600">Ümumi Bal</div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {results && (
        <div>
          <h2 className="text-2xl mb-6">Mərhələ Nəticələri</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {stages.map((stage, index) => (
              <div key={index} className="card p-6">
                <div className="text-sm text-blue-600 mb-3">Mərhələ {index + 1}</div>
                <h3 className="text-lg mb-4">{stage.name}</h3>
                
                {stage.data?.completed ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Bal:</span>
                      <span className="text-2xl font-semibold text-blue-600">
                        {stage.data.score}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Vaxt:</span>
                      <span>{stage.data.time} dəq</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-400">
                    Tamamlanmayıb
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Members */}
      <div>
        <h2 className="text-2xl mb-6">Komanda Üzvləri ({members.length})</h2>
        
        {members.length === 0 ? (
          <div className="card p-8 text-center text-gray-600">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>Komanda üzvü əlavə edilməyib</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {members.map((member: any) => (
              <div key={member.id} className="card p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-2">{member.name}</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      {member.age && <div>Yaş: {member.age}</div>}
                      {member.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{member.email}</span>
                        </div>
                      )}
                      {member.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>{member.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
