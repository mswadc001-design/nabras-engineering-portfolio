import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Download, Mail, Phone, MapPin, Briefcase, Users, Star } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeService, setActiveService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "التصميم الإنشائي",
      description: "تصاميم إنشائية متقدمة وفقاً للمعايير الهندسية العالمية",
      icon: "🏗️",
      details: "حسابات الأحمال، تصميم الأساسات، الأعمدة والكمرات"
    },
    {
      id: 2,
      title: "التصميم المعماري",
      description: "تصاميم معمارية حديثة وعملية تجمع بين الجمال والوظيفة",
      icon: "🏢",
      details: "التخطيط المعماري، الواجهات، التصاميم الداخلية"
    },
    {
      id: 3,
      title: "الديكور الداخلي",
      description: "حلول ديكور داخلي متميزة تعكس ذوق العميل",
      icon: "🎨",
      details: "تصميم الفراغات، اختيار المواد، الإضاءة والألوان"
    },
    {
      id: 4,
      title: "شوب دروينج",
      description: "رسومات تنفيذية دقيقة وتفصيلية",
      icon: "📐",
      details: "الرسومات التنفيذية، التفاصيل الإنشائية، المخططات"
    },
    {
      id: 5,
      title: "حصر الكميات",
      description: "حصر دقيق للكميات والمواد المطلوبة",
      icon: "📊",
      details: "جداول الكميات، تقديرات التكاليف، جداول المواد"
    }
  ];

  const projects = [
    {
      id: 1,
      title: "مشروع سكني متعدد الطوابق",
      category: "تصميم إنشائي ومعماري",
      image: "🏘️",
      description: "مبنى سكني 8 طوابق مع تصاميم إنشائية متقدمة"
    },
    {
      id: 2,
      title: "مشروع فيلا فاخرة",
      category: "تصميم معماري وديكور",
      image: "🏡",
      description: "فيلا حديثة مع ديكور داخلي متميز"
    },
    {
      id: 3,
      title: "مشروع مركز تجاري",
      category: "تصميم شامل",
      image: "🛍️",
      description: "مركز تجاري متكامل مع شوب دروينج دقيق"
    }
  ];

  const stats = [
    { label: "مشروع منجز", value: "50+" },
    { label: "عميل راضي", value: "100+" },
    { label: "سنة خبرة", value: "15+" },
    { label: "فريق متخصص", value: "10+" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">🏛️</span>
            <h1 className="text-xl font-bold text-slate-900">نبراس التصميم الهندسي</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#services" className="text-slate-600 hover:text-blue-600 transition">الخدمات</a>
            <a href="#projects" className="text-slate-600 hover:text-blue-600 transition">المشاريع</a>
            <a href="#contact" className="text-slate-600 hover:text-blue-600 transition">التواصل</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            حلول هندسية متكاملة
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            مجموعة متخصصة من المهندسين الفريلانسر توفر خدمات هندسية شاملة من التصميم إلى التنفيذ
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              استعرض الخدمات <ArrowRight className="mr-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              <Download className="mr-2 h-4 w-4" /> تحميل البروفايل
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">خدماتنا المتخصصة</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card 
              key={service.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setActiveService(activeService === service.id ? null : service.id)}
            >
              <CardHeader>
                <div className="text-4xl mb-4">{service.icon}</div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              {activeService === service.id && (
                <CardContent>
                  <p className="text-slate-600">{service.details}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">أحدث المشاريع</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-48 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <Button variant="outline" className="w-full">
                    عرض التفاصيل
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">عن المجموعة</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              مجموعة نبراس التصميم الهندسي تضم فريقاً متخصصاً من المهندسين الفريلانسر ذوي الخبرة العالية في مجالات الهندسة المختلفة.
            </p>
            <p className="text-slate-600 mb-4 leading-relaxed">
              نحن نقدم حلولاً هندسية متكاملة تجمع بين الدقة التقنية والإبداع التصميمي، مع الالتزام بأعلى معايير الجودة والاحترافية.
            </p>
            <div className="flex gap-4 mt-8">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400" />
                <span className="text-slate-600">تقييم 4.9/5</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-blue-600" />
                <span className="text-slate-600">فريق محترف</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg h-96 flex items-center justify-center text-8xl">
            👥
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">تواصل معنا</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <Phone className="h-8 w-8 text-blue-400 mb-4" />
                <CardTitle className="text-white">الهاتف</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">
                +966 50 123 4567
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <Mail className="h-8 w-8 text-blue-400 mb-4" />
                <CardTitle className="text-white">البريد الإلكتروني</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">
                info@nabras-eng.com
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <MapPin className="h-8 w-8 text-blue-400 mb-4" />
                <CardTitle className="text-white">الموقع</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">
                الرياض، المملكة العربية السعودية
              </CardContent>
            </Card>
          </div>
          <div className="text-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Download className="mr-2 h-4 w-4" /> تحميل البروفايل الكامل (PDF)
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p>© 2024 نبراس التصميم الهندسي. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

