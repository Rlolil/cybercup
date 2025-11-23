import { useState } from 'react'
import { UserPlus, Plus, X, CheckCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { teamApi } from '../utils/api'

interface TeamMember {
  id: string
  name: string
  age: string
  email: string
  phone: string
}

export function RegistrationPage() {
  const [formData, setFormData] = useState({
    teamName: '',
    region: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [members, setMembers] = useState<TeamMember[]>([
    { id: '1', name: '', age: '', email: '', phone: '' }
  ])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const regions = [
    'Bakı', 'Gəncə', 'Sumqayıt', 'Mingəçevir', 'Şəki', 'Lənkəran',
    'Naxçıvan', 'Qarabağ', 'Abşeron', 'Şamaxı', 'Quba', 'Qax', 'Digər'
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleMemberChange = (id: string, field: keyof TeamMember, value: string) => {
    setMembers(prev =>
      prev.map(member =>
        member.id === id ? { ...member, [field]: value } : member
      )
    )
  }

  const addMember = () => {
    setMembers(prev => [
      ...prev,
      { id: Date.now().toString(), name: '', age: '', email: '', phone: '' }
    ])
  }

  const removeMember = (id: string) => {
    if (members.length > 1) {
      setMembers(prev => prev.filter(m => m.id !== id))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Şifrələr uyğun gəlmir')
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('Şifrə ən azı 6 simvol olmalıdır')
      setLoading(false)
      return
    }

    const hasValidMember = members.some(m => m.name.trim() !== '')
    if (!hasValidMember) {
      setError('Ən azı bir komanda üzvü əlavə edin')
      setLoading(false)
      return
    }

    try {
      const validMembers = members.filter(m => m.name.trim() !== '').map(m => ({
        name: m.name,
        age: m.age ? parseInt(m.age) : null,
        email: m.email || null,
        phone: m.phone || null
      }))

      await teamApi.signup({
        email: formData.email,
        password: formData.password,
        teamName: formData.teamName,
        region: formData.region,
        members: validMembers
      })

      setSuccess(true)
      setFormData({ teamName: '', region: '', email: '', password: '', confirmPassword: '' })
      setMembers([{ id: '1', name: '', age: '', email: '', phone: '' }])
    } catch (err: any) {
      setError(err.message || 'Qeydiyyat zamanı xəta baş verdi')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto fade-in">
        <div className="card p-12 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4">Qeydiyyat Tamamlandı!</h2>
          <p className="text-gray-600 mb-8">
            Komandanız uğurla qeydiyyatdan keçdi. Müsabiqə haqqında məlumat email ünvanınıza göndəriləcək.
          </p>
          <Button
            onClick={() => setSuccess(false)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Yeni Qeydiyyat
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-4">Komanda Qeydiyyatı</h1>
        <p className="text-gray-600">
          CyberTalents Teen Cup müsabiqəsinə qatılmaq üçün qeydiyyatdan keçin
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Team Info */}
        <div className="card p-6">
          <h2 className="text-xl mb-5">Komanda Məlumatları</h2>

          {error && (
            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Komanda Adı *
                </label>
                <Input
                  name="teamName"
                  value={formData.teamName}
                  onChange={handleChange}
                  placeholder="Məsələn: CyberHawks"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Region *
                </label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full h-10 px-3 rounded-md border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Seçin</option>
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="team@example.com"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şifrə *
                </label>
                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şifrə Təkrarı *
                </label>
                <Input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Members */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl">Komanda Üzvləri</h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addMember}
            >
              <Plus className="w-4 h-4 mr-2" />
              Əlavə Et
            </Button>
          </div>

          <div className="space-y-4">
            {members.map((member, index) => (
              <div key={member.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700">Üzv {index + 1}</span>
                  {members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMember(member.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <Input
                      value={member.name}
                      onChange={(e) => handleMemberChange(member.id, 'name', e.target.value)}
                      placeholder="Ad, Soyad *"
                      required={index === 0}
                    />
                  </div>
                  <Input
                    type="number"
                    value={member.age}
                    onChange={(e) => handleMemberChange(member.id, 'age', e.target.value)}
                    placeholder="Yaş"
                    min="10"
                    max="20"
                  />
                  <Input
                    type="tel"
                    value={member.phone}
                    onChange={(e) => handleMemberChange(member.id, 'phone', e.target.value)}
                    placeholder="Telefon"
                  />
                  <div className="sm:col-span-2">
                    <Input
                      type="email"
                      value={member.email}
                      onChange={(e) => handleMemberChange(member.id, 'email', e.target.value)}
                      placeholder="Email"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          size="lg"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Qeydiyyat edilir...
            </>
          ) : (
            <>
              <UserPlus className="w-5 h-5 mr-2" />
              Qeydiyyatdan Keç
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
