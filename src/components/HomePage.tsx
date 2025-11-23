import { Shield, Code, Trophy, Users, ArrowRight, Calendar } from 'lucide-react'
import { Button } from './ui/button'

interface HomePageProps {
  onNavigate: (page: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="text-center py-16 fade-in">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full mb-8 text-sm">
          <Shield className="w-4 h-4" />
          2025 Müsabiqəsi
        </div>
        
        <h1 className="text-5xl md:text-6xl mb-6">
          CyberTalents<br />
          <span className="text-blue-600">Teen Cup</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Gənclərin kibertəhlükəsizlik bacarıqlarını inkişaf etdirən milli müsabiqə
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            onClick={() => onNavigate('registration')}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Qeydiyyat
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => onNavigate('teams')}
          >
            <Users className="w-5 h-5 mr-2" />
            Komandalar
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => onNavigate('results')}
          >
            <Trophy className="w-5 h-5 mr-2" />
            Nəticələr
          </Button>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-center mb-12">Nəyə Görə İştirak Etməlisiniz?</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              icon: Shield,
              title: 'Kibertəhlükəsizlik',
              desc: 'Real dünya problemlərini həll edin'
            },
            {
              icon: Code,
              title: 'Praktiki Bacarıqlar',
              desc: 'Əməli tapşırıqlarla öyrənin'
            },
            {
              icon: Trophy,
              title: 'Mükafatlar',
              desc: 'Qaliblər qiymətli mükafatlar qazanır'
            },
            {
              icon: Users,
              title: 'Komanda İşi',
              desc: 'Birlikdə daha güclüsünüz'
            }
          ].map((item, i) => (
            <div key={i} className="card p-6 text-center">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stages */}
      <section>
        <h2 className="text-center mb-12">Müsabiqə Mərhələləri</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              num: '1',
              title: 'Onlayn Seçim İmtahanı',
              time: '2 saat',
              desc: 'Nəzəri biliklərin yoxlanılması'
            },
            {
              num: '2',
              title: 'Əyani İmtahan',
              time: '2 saat',
              desc: 'Komanda qərarları və təhlil'
            },
            {
              num: '3',
              title: 'Praktiki Yarış',
              time: '3 saat',
              desc: 'CTF formatında praktiki tapşırıqlar'
            }
          ].map((stage) => (
            <div key={stage.num} className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-blue-600">Mərhələ {stage.num}</span>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  {stage.time}
                </div>
              </div>
              <h3 className="text-xl mb-2">{stage.title}</h3>
              <p className="text-gray-600 text-sm">{stage.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 text-white rounded-2xl p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">100+</div>
            <div className="text-blue-100">Komanda</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">400+</div>
            <div className="text-blue-100">İştirakçı</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">3</div>
            <div className="text-blue-100">Mərhələ</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">7</div>
            <div className="text-blue-100">Saat</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12">
        <div className="card p-12 max-w-2xl mx-auto">
          <Shield className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl mb-4">Hazırsınız?</h2>
          <p className="text-gray-600 mb-8">
            Komandanızı qeydiyyatdan keçirin və kibertəhlükəsizlik dünyasına qədəm atın!
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate('registration')}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            İndi Qeydiyyatdan Keç
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  )
}
