import { useState, useEffect } from 'react'
import { Trophy, Medal, Award } from 'lucide-react'
import { resultsApi } from '../utils/api'

interface Result {
  teamId: string
  teamName: string
  region: string
  status: string
  stage1: { score: number; time: number; completed: boolean }
  stage2: { score: number; time: number; completed: boolean }
  stage3: { score: number; time: number; completed: boolean }
  totalScore: number
}

type TabType = 'all' | 'stage1' | 'stage2' | 'stage3'

export function ResultsPage() {
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<TabType>('all')

  useEffect(() => {
    loadResults()
  }, [])

  const loadResults = async () => {
    try {
      const data = await resultsApi.getAll()
      setResults(data.results || [])
    } catch (error) {
      console.error('Error loading results:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSortedResults = () => {
    let sorted = [...results]
    
    if (activeTab !== 'all') {
      sorted = sorted.filter(r => r[activeTab].completed)
      sorted.sort((a, b) => {
        const diff = b[activeTab].score - a[activeTab].score
        return diff !== 0 ? diff : a[activeTab].time - b[activeTab].time
      })
    } else {
      sorted.sort((a, b) => b.totalScore - a.totalScore)
    }
    
    return sorted
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />
    if (rank === 3) return <Award className="w-6 h-6 text-orange-600" />
    return <span className="w-6 text-center font-semibold text-gray-600">{rank}</span>
  }

  const tabs = [
    { id: 'all' as const, label: 'Ümumi' },
    { id: 'stage1' as const, label: 'Mərhələ 1' },
    { id: 'stage2' as const, label: 'Mərhələ 2' },
    { id: 'stage3' as const, label: 'Mərhələ 3' }
  ]

  const sortedResults = getSortedResults()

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
        <h1 className="mb-4">Nəticələr</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Müsabiqənin cari nəticələri və lider lövhə
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex bg-white rounded-lg border border-gray-200 p-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm transition ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {sortedResults.length === 0 ? (
        <div className="card p-12 text-center">
          <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">Hələ ki nəticə yoxdur</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Yer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Komanda</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Region</th>
                  {activeTab === 'all' ? (
                    <>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">M1</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">M2</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">M3</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Ümumi</th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Bal</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Vaxt</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sortedResults.map((result, index) => (
                  <tr key={result.teamId} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      {getRankIcon(index + 1)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{result.teamName}</div>
                      <div className="text-sm text-gray-500">{result.status}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{result.region}</td>
                    
                    {activeTab === 'all' ? (
                      <>
                        <td className="px-6 py-4 text-center">
                          <span className={result.stage1.completed ? 'text-gray-900' : 'text-gray-300'}>
                            {result.stage1.completed ? result.stage1.score : '—'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={result.stage2.completed ? 'text-gray-900' : 'text-gray-300'}>
                            {result.stage2.completed ? result.stage2.score : '—'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={result.stage3.completed ? 'text-gray-900' : 'text-gray-300'}>
                            {result.stage3.completed ? result.stage3.score : '—'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-lg font-semibold text-blue-600">
                            {result.totalScore}
                          </span>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4 text-center">
                          <span className="text-lg font-semibold text-blue-600">
                            {result[activeTab].score}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center text-gray-600">
                          {result[activeTab].time} dəq
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-100">
            {sortedResults.map((result, index) => (
              <div key={result.teamId} className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="mt-1">{getRankIcon(index + 1)}</div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 mb-1">{result.teamName}</div>
                    <div className="text-sm text-gray-600">{result.region}</div>
                    <div className="text-sm text-gray-500">{result.status}</div>
                  </div>
                </div>

                {activeTab === 'all' ? (
                  <div className="grid grid-cols-4 gap-2 text-center text-sm">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">M1</div>
                      <div className={result.stage1.completed ? 'text-gray-900' : 'text-gray-300'}>
                        {result.stage1.completed ? result.stage1.score : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">M2</div>
                      <div className={result.stage2.completed ? 'text-gray-900' : 'text-gray-300'}>
                        {result.stage2.completed ? result.stage2.score : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">M3</div>
                      <div className={result.stage3.completed ? 'text-gray-900' : 'text-gray-300'}>
                        {result.stage3.completed ? result.stage3.score : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Ümumi</div>
                      <div className="font-semibold text-blue-600">{result.totalScore}</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-around text-sm">
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">Bal</div>
                      <div className="font-semibold text-blue-600">{result[activeTab].score}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">Vaxt</div>
                      <div className="text-gray-900">{result[activeTab].time} dəq</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
