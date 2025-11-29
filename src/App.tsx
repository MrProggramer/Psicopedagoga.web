import { useState, useEffect } from 'react'
import { 
  FaGraduationCap, 
  FaSearch, 
  FaBullseye, 
  FaRocket, 
  FaUsers, 
  FaBook, 
  FaBriefcase,
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaClock,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaStar,
  FaCalendar,
  FaInfoCircle,
  FaBars,
  FaTimes,
  FaLightbulb,
  FaUserTie
} from 'react-icons/fa'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showWhatsAppMenu, setShowWhatsAppMenu] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const [isWhatsAppExiting, setIsWhatsAppExiting] = useState(false)
  const [isWhatsAppEntering, setIsWhatsAppEntering] = useState(false)
  const [activeHeroText, setActiveHeroText] = useState(0)
  const [heroAnimationState, setHeroAnimationState] = useState<'idle' | 'exiting' | 'pre-entering' | 'entering'>('entering')

  // Hero texts data
  const heroTexts = [
    {
      title: "Transformando",
      subtitle: "Vidas",
      description: "Especializada en selección de personal, orientación vocacional profesional y desarrollo de carrera para empresas, adolescentes y adultos."
    },
    {
      title: "Orientación",
      subtitle: "Vocacional",
      description: "Descubre tu vocación y encuentra el camino profesional que realmente te apasiona."
    },
    {
      title: "Selección de",
      subtitle: "Personal",
      description: "Ayudo a las empresas a encontrar el talento perfecto que impulse su crecimiento."
    },
    {
      title: "Desarrollo de",
      subtitle: "Carrera",
      description: "Potencia tu perfil profesional y alcanza tus objetivos laborales con estrategias personalizadas."
    },
    {
      title: "Coaching",
      subtitle: "Laboral",
      description: "Preparación completa para entrevistas, armado de CV y desarrollo de habilidades profesionales."
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Detectar sección activa
      const sections = ['inicio', 'sobre-mi', 'servicios', 'metodologia', 'contacto']
      const currentSection = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 150 && rect.bottom >= 150
        }
        return false
      })
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animación inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroAnimationState('idle')
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  // Auto-rotate hero texts cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      // Paso 1: Iniciar salida del texto actual
      setHeroAnimationState('exiting')
      
      // Paso 2: Después de 600ms (duración de salida), cambiar contenido
      setTimeout(() => {
        // Cambiar el estado a 'pre-entering' y el texto al mismo tiempo
        // El nuevo elemento se montará con estado 'pre-entering' (invisible)
        setHeroAnimationState('pre-entering')
        setActiveHeroText((prev) => (prev === 4 ? 0 : prev + 1))
        
        // Usar requestAnimationFrame para asegurar que el nuevo elemento se montó
        // y luego aplicar la animación de entrada
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setHeroAnimationState('entering')
            
            // Paso 3: Después de 600ms (duración de entrada), volver a idle
            setTimeout(() => {
              setHeroAnimationState('idle')
            }, 600)
          })
        })
      }, 600)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [])

  // Cerrar menú WhatsApp al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const whatsAppContainer = document.querySelector('[data-whatsapp-container]')
      if (whatsAppContainer && showWhatsAppMenu && !whatsAppContainer.contains(event.target as Node)) {
        setIsWhatsAppExiting(true)
        setTimeout(() => {
          setShowWhatsAppMenu(false)
          setIsWhatsAppExiting(false)
        }, 300)
      }
    }

    if (showWhatsAppMenu) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showWhatsAppMenu])

  const handleWhatsAppClick = () => {
    if (showWhatsAppMenu) {
      // Si está abierto, iniciar animación de salida
      setIsWhatsAppExiting(true)
      setTimeout(() => {
        setShowWhatsAppMenu(false)
        setIsWhatsAppExiting(false)
      }, 300)
    } else {
      // Si está cerrado, resetear primero y luego abrir
      setIsWhatsAppExiting(false)
      setIsWhatsAppEntering(true)
      setShowWhatsAppMenu(true)
      requestAnimationFrame(() => {
        setTimeout(() => {
          setIsWhatsAppEntering(false)
        }, 0)
      })
    }
  }

  const handleTemplateClick = (template: string) => {
    const phoneNumber = "5492236003746"
    const encodedMessage = encodeURIComponent(template)
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank')
    setIsWhatsAppExiting(true)
    setTimeout(() => {
      setShowWhatsAppMenu(false)
      setIsWhatsAppExiting(false)
    }, 300)
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Header/Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''} bg-white/95 backdrop-blur-md`}>
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-2 group">
              <div className="bg-teal-600 rounded-lg p-2 group-hover:bg-teal-700 transition">
                <FaGraduationCap className="text-white text-xl" />
              </div>
              <div className="text-2xl font-display font-bold bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent">
                Psicopedagogía
              </div>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <a 
                href="#inicio" 
                className={`group relative px-3 py-2 transition-all duration-300 ${activeSection === 'inicio' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-white'}`}
              >
                <span className="relative z-10">Inicio</span>
                {activeSection === 'inicio' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 z-20"></span>
                )}
                <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-sky-500 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-0 group-hover:opacity-100"></span>
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 group-hover:left-0 group-hover:w-full transition-all duration-300 z-10"></span>
              </a>
              <a 
                href="#sobre-mi" 
                className={`group relative px-3 py-2 transition-all duration-300 ${activeSection === 'sobre-mi' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-white'}`}
              >
                <span className="relative z-10">Sobre Mí</span>
                {activeSection === 'sobre-mi' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 z-20"></span>
                )}
                <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-sky-500 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-0 group-hover:opacity-100"></span>
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 group-hover:left-0 group-hover:w-full transition-all duration-300 z-10"></span>
              </a>
              <a 
                href="#servicios" 
                className={`group relative px-3 py-2 transition-all duration-300 ${activeSection === 'servicios' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-white'}`}
              >
                <span className="relative z-10">Servicios</span>
                {activeSection === 'servicios' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 z-20"></span>
                )}
                <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-sky-500 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-0 group-hover:opacity-100"></span>
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 group-hover:left-0 group-hover:w-full transition-all duration-300 z-10"></span>
              </a>
              <a 
                href="#metodologia" 
                className={`group relative px-3 py-2 transition-all duration-300 ${activeSection === 'metodologia' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-white'}`}
              >
                <span className="relative z-10">Metodología</span>
                {activeSection === 'metodologia' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 z-20"></span>
                )}
                <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-sky-500 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-0 group-hover:opacity-100"></span>
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 group-hover:left-0 group-hover:w-full transition-all duration-300 z-10"></span>
              </a>
              <a 
                href="#contacto" 
                className={`group relative px-3 py-2 transition-all duration-300 ${activeSection === 'contacto' ? 'text-teal-600 font-semibold' : 'text-gray-700 hover:text-white'}`}
              >
                <span className="relative z-10">Contacto</span>
                {activeSection === 'contacto' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 z-20"></span>
                )}
                <span className="absolute inset-0 bg-gradient-to-r from-teal-600 to-sky-500 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-0 group-hover:opacity-100"></span>
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-600 to-sky-500 group-hover:left-0 group-hover:w-full transition-all duration-300 z-10"></span>
              </a>
              <a 
                href="#contacto" 
                className="ml-4 bg-gradient-to-r from-teal-600 to-sky-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Agenda
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-teal-600 hover:text-teal-700 transition"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 animate__animated animate__fadeInDown">
            <div className="container mx-auto px-4 py-6 space-y-4">
              <a 
                href="#inicio" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 transition-colors ${activeSection === 'inicio' ? 'text-teal-600 font-semibold border-l-4 border-teal-600 pl-4' : 'text-gray-700'}`}
              >
                Inicio
              </a>
              <a 
                href="#sobre-mi" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 transition-colors ${activeSection === 'sobre-mi' ? 'text-teal-600 font-semibold border-l-4 border-teal-600 pl-4' : 'text-gray-700'}`}
              >
                Sobre Mí
              </a>
              <a 
                href="#servicios" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 transition-colors ${activeSection === 'servicios' ? 'text-teal-600 font-semibold border-l-4 border-teal-600 pl-4' : 'text-gray-700'}`}
              >
                Servicios
              </a>
              <a 
                href="#metodologia" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 transition-colors ${activeSection === 'metodologia' ? 'text-teal-600 font-semibold border-l-4 border-teal-600 pl-4' : 'text-gray-700'}`}
              >
                Metodología
              </a>
              <a 
                href="#contacto" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2 transition-colors ${activeSection === 'contacto' ? 'text-teal-600 font-semibold border-l-4 border-teal-600 pl-4' : 'text-gray-700'}`}
              >
                Contacto
              </a>
              <a 
                href="#contacto" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center bg-gradient-to-r from-teal-600 to-sky-500 text-white px-6 py-3 rounded-full font-semibold mt-4"
              >
                Agenda una Consulta
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex items-center pt-20 md:pt-32 pb-20 md:pb-20 bg-gradient-to-br from-teal-600 via-sky-500 to-blue-400 text-white overflow-hidden relative">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-600/30 to-transparent hidden md:block"></div>
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 w-full relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="space-y-6 md:space-y-8">
                <div>
                  <span className="text-teal-100 font-semibold text-sm md:text-sm uppercase tracking-wider mb-3 md:mb-4 inline-block">Natalia Allegrini</span>
                  <div className="relative h-[140px] md:h-[180px] overflow-hidden">
                    <h1 
                      key={`title-${activeHeroText}`}
                      className={`text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-5 md:mb-6 absolute inset-0 transition-none ${
                        heroAnimationState === 'exiting' 
                          ? 'animate-slide-out-left' 
                          : heroAnimationState === 'entering' 
                          ? 'animate-slide-in-left' 
                          : heroAnimationState === 'pre-entering'
                          ? 'hero-text-initial-state'
                          : ''
                      }`}
                    >
                      <span className="block">{heroTexts[activeHeroText].title}</span>
                      <span className="block text-white">{heroTexts[activeHeroText].subtitle}</span>
                    </h1>
                  </div>
                </div>
                <div className="relative h-[120px] md:h-[80px] overflow-hidden">
                  <p 
                    key={`description-${activeHeroText}`}
                    className={`text-base md:text-lg lg:text-xl text-teal-50 leading-relaxed absolute inset-0 transition-none ${
                      heroAnimationState === 'exiting' 
                        ? 'animate-slide-out-left' 
                        : heroAnimationState === 'entering' 
                        ? 'animate-slide-in-left' 
                        : heroAnimationState === 'pre-entering'
                        ? 'hero-text-initial-state'
                        : ''
                    }`}
                  >
                    {heroTexts[activeHeroText].description}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3 md:gap-4 animate__animated animate__fadeInUp animate__delay-2s pt-2">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-4 md:p-4 border border-white/20">
                    <p className="text-3xl md:text-3xl font-bold text-white">100%</p>
                    <p className="text-xs md:text-sm text-teal-100 mt-1">Personalizado</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-4 md:p-4 border border-white/20">
                    <p className="text-3xl md:text-3xl font-bold text-white">10+</p>
                    <p className="text-xs md:text-sm text-teal-100 mt-1">Años Experiencia</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-4 md:p-4 border border-white/20">
                    <p className="text-3xl md:text-3xl font-bold text-white">250+</p>
                    <p className="text-xs md:text-sm text-teal-100 mt-1">Personas</p>
                  </div>
                </div>
                <a href="#contacto" className="inline-flex items-center gap-2 md:gap-3 bg-white text-teal-600 px-6 md:px-8 py-4 md:py-4 rounded-lg text-base md:text-base font-bold hover:bg-teal-50 hover:scale-105 transition shadow-2xl group animate__animated animate__fadeInUp animate__delay-3s">
                  Consultar Disponibilidad
                  <span className="group-hover:translate-x-2 transition">→</span>
                </a>
              </div>
              <div className="hidden lg:block relative lg:h-[500px] animate__animated animate__fadeInRight animate__delay-1s">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-lg rounded-3xl transform rotate-6 border border-white/20"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-400/20 to-sky-400/20 rounded-3xl backdrop-blur-sm flex items-center justify-center transform -rotate-3 overflow-hidden">
                  <div className="flex flex-col items-center justify-center w-full h-full transform rotate-3">
                    <div className="bg-white/20 backdrop-blur-md rounded-full p-12 border-4 border-white/30 shadow-2xl">
                      <FaLightbulb className="text-white text-9xl" />
                    </div>
                    <p className="mt-8 text-white/90 text-xl font-semibold text-center px-8">Transformando vidas a través del conocimiento</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Mí */}
      <section id="sobre-mi" className="py-12 md:py-20 bg-gradient-to-br from-gray-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12 md:mb-16 text-gray-800 animate__animated animate__fadeIn">Sobre Mí</h2>
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="animate__animated animate__fadeInLeft">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-sky-400 rounded-2xl transform rotate-6 opacity-20"></div>
                  <div className="relative bg-gradient-to-br from-teal-50 to-sky-50 rounded-2xl overflow-hidden shadow-2xl p-12 flex items-center justify-center min-h-[400px]">
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-teal-600 to-sky-600 rounded-full p-8 mx-auto mb-6 shadow-xl w-48 h-48 flex items-center justify-center">
                        <FaUserTie className="text-white text-7xl" />
                      </div>
                      <div className="flex items-center justify-center gap-2 text-teal-700">
                        <FaGraduationCap className="text-2xl" />
                        <p className="text-lg font-semibold">Profesional Certificada</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="animate__animated animate__fadeInRight space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 text-teal-700">Natalia Lorena Allegrini</h3>
                  <p className="text-lg md:text-xl text-teal-600 font-semibold mb-4">Licenciada en Psicopedagogía</p>
                </div>
                <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                  Especializada en <strong>selección de personal para empresas</strong>, orientación vocacional profesional 
                  y desarrollo de carrera. Con años de experiencia acompañando a adolescentes y adultos 
                  en la construcción de su futuro laboral.
                </p>
                <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                  Ofrezco un enfoque integral que combina herramientas psicopedagógicas con las necesidades 
                  del mercado laboral actual, ayudando tanto a personas como a empresas a encontrar el mejor match profesional.
                </p>
                <div className="pt-4">
                  <p className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">Especialidades</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-gradient-to-r from-teal-500 to-sky-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition">Selección de Personal</span>
                    <span className="bg-gradient-to-r from-teal-500 to-sky-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition">Orientación Vocacional</span>
                    <span className="bg-gradient-to-r from-teal-500 to-sky-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition">Desarrollo de Carrera</span>
                    <span className="bg-gradient-to-r from-teal-500 to-sky-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition">Coaching Laboral</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-12 md:py-20 bg-gradient-to-br from-teal-50 via-sky-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8 md:mb-12 text-gray-800 animate__animated animate__fadeIn">Servicios</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <div className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-teal-200 relative overflow-hidden animate__animated animate__fadeIn">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-sky-100 rounded-full opacity-0 group-hover:opacity-50 transform translate-x-16 -translate-y-16 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <FaUsers className="text-4xl md:text-5xl text-teal-600 group-hover:scale-110 group-hover:text-teal-700 transition-transform duration-300" />
                  <h3 className="text-xl md:text-2xl font-semibold text-teal-700 group-hover:text-teal-800 transition-colors">Selección de Personal</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  Identificación y evaluación de candidatos que mejor se adapten al perfil requerido. 
                  Análisis de competencias, habilidades blandas y fit cultural.
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-teal-200 relative overflow-hidden animate__animated animate__fadeIn animate__delay-1s">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-sky-100 rounded-full opacity-0 group-hover:opacity-50 transform translate-x-16 -translate-y-16 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <FaBullseye className="text-4xl md:text-5xl text-teal-600 group-hover:scale-110 group-hover:text-teal-700 transition-transform duration-300" />
                  <h3 className="text-xl md:text-2xl font-semibold text-teal-700 group-hover:text-teal-800 transition-colors">Orientación Vocacional</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  Para adolescentes y adultos. Exploración de intereses, aptitudes y oportunidades 
                  del mercado para tomar decisiones informadas sobre tu futuro profesional.
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-teal-200 relative overflow-hidden animate__animated animate__fadeIn animate__delay-2s">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-sky-100 rounded-full opacity-0 group-hover:opacity-50 transform translate-x-16 -translate-y-16 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <FaBriefcase className="text-4xl md:text-5xl text-teal-600 group-hover:scale-110 group-hover:text-teal-700 transition-transform duration-300" />
                  <h3 className="text-xl md:text-2xl font-semibold text-teal-700 group-hover:text-teal-800 transition-colors">Asesorías para Armado de CV</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  Potencia tu perfil profesional con un currículum efectivo que destaque tus fortalezas 
                  y sea atractivo para los reclutadores.
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-teal-200 relative overflow-hidden animate__animated animate__fadeIn">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-sky-100 rounded-full opacity-0 group-hover:opacity-50 transform translate-x-16 -translate-y-16 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <FaRocket className="text-4xl md:text-5xl text-teal-600 group-hover:scale-110 group-hover:text-teal-700 transition-transform duration-300" />
                  <h3 className="text-xl md:text-2xl font-semibold text-teal-700 group-hover:text-teal-800 transition-colors">Entrenamientos para Entrevistas</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  Prepárate para tus primeras entrevistas laborales. Práctica de respuestas, 
                  manejo de ansiedad y estrategias de comunicación efectiva.
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-teal-200 relative overflow-hidden animate__animated animate__fadeIn animate__delay-1s">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-sky-100 rounded-full opacity-0 group-hover:opacity-50 transform translate-x-16 -translate-y-16 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <FaSearch className="text-4xl md:text-5xl text-teal-600 group-hover:scale-110 group-hover:text-teal-700 transition-transform duration-300" />
                  <h3 className="text-xl md:text-2xl font-semibold text-teal-700 group-hover:text-teal-800 transition-colors">Análisis de Perfil</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  Evaluación completa de tu perfil profesional para identificar fortalezas, 
                  áreas de mejora y oportunidades de crecimiento en tu carrera.
                </p>
              </div>
            </div>
            <div className="group bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-teal-200 relative overflow-hidden animate__animated animate__fadeIn animate__delay-2s">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-sky-100 rounded-full opacity-0 group-hover:opacity-50 transform translate-x-16 -translate-y-16 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3 md:mb-4">
                  <FaStar className="text-4xl md:text-5xl text-teal-600 group-hover:scale-110 group-hover:text-teal-700 transition-transform duration-300" />
                  <h3 className="text-xl md:text-2xl font-semibold text-teal-700 group-hover:text-teal-800 transition-colors">Desarrollo de Marca Personal</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  Construye tu marca personal profesional y destácate en el mercado laboral. 
                  Estrategias para posicionarte como referente en tu área.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metodología */}
      <section id="metodologia" className="py-12 md:py-20 bg-gradient-to-br from-teal-50 via-sky-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8 md:mb-12 text-gray-800 animate__animated animate__fadeIn">Mi Metodología</h2>
            
            {/* Desktop: Horizontal Timeline */}
            <div className="hidden lg:block relative py-4 md:py-8">
              {/* Horizontal Line */}
              <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-sky-500 via-blue-400 to-indigo-500"></div>
              
              {/* Timeline Items */}
              <div className="grid grid-cols-4 gap-6">
                {/* Step 1 */}
                <div className="relative animate__animated animate__fadeIn">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 mb-4">
                      <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-full w-20 h-20 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                        <FaSearch className="text-3xl" />
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-t-4 border-teal-500">
                      <span className="bg-teal-100 text-teal-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 1</span>
                      <h3 className="text-xl font-semibold text-teal-700 mb-3">Evaluación Inicial</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Primera entrevista y evaluación completa para comprender la situación, identificar 
                        necesidades y establecer objetivos claros.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative animate__animated animate__fadeIn animate__delay-1s">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 mb-4">
                      <div className="bg-gradient-to-br from-sky-500 to-sky-600 text-white rounded-full w-20 h-20 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                        <FaBullseye className="text-3xl" />
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-t-4 border-sky-500">
                      <span className="bg-sky-100 text-sky-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 2</span>
                      <h3 className="text-xl font-semibold text-teal-700 mb-3">Plan Personalizado</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Diseño de un plan de trabajo individualizado basado en las fortalezas y áreas 
                        de mejora identificadas, con objetivos realistas y medibles.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative animate__animated animate__fadeIn animate__delay-2s">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 mb-4">
                      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full w-20 h-20 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                        <FaRocket className="text-3xl" />
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-t-4 border-blue-500">
                      <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 3</span>
                      <h3 className="text-xl font-semibold text-teal-700 mb-3">Intervención Activa</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Sesiones de trabajo dinámicas y participativas, utilizando herramientas lúdicas 
                        y estrategias innovadoras adaptadas a cada persona.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative animate__animated animate__fadeIn animate__delay-3s">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative z-10 mb-4">
                      <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-full w-20 h-20 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                        <FaBook className="text-3xl" />
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border-t-4 border-indigo-500">
                      <span className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 4</span>
                      <h3 className="text-xl font-semibold text-teal-700 mb-3">Seguimiento y Ajustes</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Evaluación continua del progreso con ajustes estratégicos según resultados, 
                        manteniendo comunicación constante con la familia.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile: Vertical Timeline */}
            <div className="lg:hidden">
              <div className="space-y-8">
                {/* Step 1 */}
                <div className="relative flex items-start gap-4 animate__animated animate__fadeIn">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl">
                      <FaSearch className="text-2xl" />
                    </div>
                    <div className="w-0.5 h-full bg-gradient-to-b from-teal-500 to-sky-500 mt-4"></div>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-l-4 border-teal-500">
                    <span className="bg-teal-100 text-teal-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 1</span>
                    <h3 className="text-lg font-semibold text-teal-700 mb-2">Evaluación Inicial</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Primera entrevista y evaluación completa para comprender la situación, identificar 
                      necesidades y establecer objetivos claros.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-start gap-4 animate__animated animate__fadeIn animate__delay-1s">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="bg-gradient-to-br from-sky-500 to-sky-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl">
                      <FaBullseye className="text-2xl" />
                    </div>
                    <div className="w-0.5 h-full bg-gradient-to-b from-sky-500 to-blue-500 mt-4"></div>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-l-4 border-sky-500">
                    <span className="bg-sky-100 text-sky-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 2</span>
                    <h3 className="text-lg font-semibold text-teal-700 mb-2">Plan Personalizado</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Diseño de un plan de trabajo individualizado basado en las fortalezas y áreas 
                      de mejora identificadas, con objetivos realistas y medibles.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-start gap-4 animate__animated animate__fadeIn animate__delay-2s">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl">
                      <FaRocket className="text-2xl" />
                    </div>
                    <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-indigo-500 mt-4"></div>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-l-4 border-blue-500">
                    <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 3</span>
                    <h3 className="text-lg font-semibold text-teal-700 mb-2">Intervención Activa</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Sesiones de trabajo dinámicas y participativas, utilizando herramientas lúdicas 
                      y estrategias innovadoras adaptadas a cada persona.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative flex items-start gap-4 animate__animated animate__fadeIn animate__delay-3s">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl">
                      <FaBook className="text-2xl" />
                    </div>
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-l-4 border-indigo-500">
                    <span className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full text-xs mb-3 inline-block">Paso 4</span>
                    <h3 className="text-lg font-semibold text-teal-700 mb-2">Seguimiento y Ajustes</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Evaluación continua del progreso con ajustes estratégicos según resultados, 
                      manteniendo comunicación constante con la familia.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-teal-600 to-sky-500 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8 md:mb-12 animate__animated animate__fadeIn">Lo que Dicen las Familias</h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 md:p-8 animate__animated animate__fadeInLeft">
              <div className="flex gap-1 mb-3 md:mb-4">
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
              </div>
              <p className="mb-3 md:mb-4 italic leading-relaxed text-sm md:text-base">
                "Gracias a su ayuda, mi hijo mejoró significativamente en su rendimiento escolar. 
                Su metodología personalizada hizo toda la diferencia."
              </p>
              <p className="font-semibold text-sm md:text-base">- María G., Madre</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 md:p-8 animate__animated animate__fadeInRight">
              <div className="flex gap-1 mb-3 md:mb-4">
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
                <FaStar className="text-yellow-300" />
              </div>
              <p className="mb-3 md:mb-4 italic leading-relaxed text-sm md:text-base">
                "Profesional excepcional, empática y dedicada. Acompañó a mi hija en su proceso 
                de orientación vocacional de manera excelente."
              </p>
              <p className="font-semibold text-sm md:text-base">- Carlos M., Padre</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8 md:mb-12 text-gray-800 animate__animated animate__fadeIn">Contacto</h2>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-teal-700">Información de Contacto</h3>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-teal-600 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="text-base md:text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 text-sm md:text-base">Email</p>
                      <p className="text-gray-600 text-sm md:text-base break-words">consulta@psicopedagogia.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-teal-600 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center flex-shrink-0">
                      <FaPhone className="text-base md:text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 text-sm md:text-base">Teléfono</p>
                      <p className="text-gray-600 text-sm md:text-base">+54 11 1234-5678</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-teal-600 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-base md:text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 text-sm md:text-base">Ubicación</p>
                      <p className="text-gray-600 text-sm md:text-base">Buenos Aires, Argentina</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="bg-teal-600 text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center flex-shrink-0">
                      <FaClock className="text-base md:text-xl" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 text-sm md:text-base">Horarios</p>
                      <p className="text-gray-600 text-sm md:text-base">Lun - Vie: 9:00 - 19:00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg">
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-teal-700">Agenda tu Consulta</h3>
                <form className="space-y-3 md:space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Nombre</label>
                    <input 
                      type="text" 
                      className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm md:text-base"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm md:text-base"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Teléfono</label>
                    <input 
                      type="tel" 
                      className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm md:text-base"
                      placeholder="+54 11 1234-5678"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Mensaje</label>
                    <textarea 
                      rows={4}
                      className="w-full px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent text-sm md:text-base"
                      placeholder="Cuéntame cómo puedo ayudarte..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition text-sm md:text-base"
                  >
                    Enviar Mensaje
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-display font-bold mb-4">Psicopedagogía</div>
          <p className="text-gray-400 mb-6">Transformando vidas a través de la educación</p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-3xl hover:text-teal-400 transition"><FaFacebook /></a>
            <a href="#" className="text-3xl hover:text-teal-400 transition"><FaInstagram /></a>
            <a href="#" className="text-3xl hover:text-teal-400 transition"><FaLinkedin /></a>
          </div>
          <div className="border-t border-gray-700 pt-6 text-gray-400">
            <p>&copy; {new Date().getFullYear()} Psicopedagogía. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botón WhatsApp con menú desplegable */}
      <div className="fixed bottom-8 right-8 z-50" data-whatsapp-container>
        {/* Menú desplegable de mensajes */}
        {(showWhatsAppMenu || isWhatsAppExiting) && (
          <div className={`absolute bottom-20 right-0 mb-4 bg-white rounded-2xl shadow-2xl p-4 w-72 transition-all duration-300 ${
            isWhatsAppExiting ? 'opacity-0 transform translate-y-4' : 
            isWhatsAppEntering ? 'opacity-0 transform translate-y-4' : 
            'opacity-100 transform translate-y-0'
          }`}>
            <div className="text-center mb-3">
              <p className="text-sm font-semibold text-gray-800 mb-2">¿Cómo puedo ayudarte?</p>
              <div className="w-full h-px bg-gradient-to-r from-teal-500 to-sky-500"></div>
            </div>
            
            <button
              onClick={() => handleTemplateClick("¡Hola! Me gustaría agendar una consulta inicial.")}
              className="w-full text-left p-3 mb-2 rounded-lg hover:bg-teal-50 transition text-gray-700 hover:text-teal-700 border border-transparent hover:border-teal-200 flex items-center gap-3"
            >
              <FaCalendar className="text-teal-600 flex-shrink-0" />
              <div>
                <div className="font-semibold text-sm mb-1">Agendar Consulta</div>
                <div className="text-xs text-gray-500">Solicitar una cita inicial</div>
              </div>
            </button>
            
            <button
              onClick={() => handleTemplateClick("¡Hola! Me gustaría conocer más sobre la evaluación psicopedagógica.")}
              className="w-full text-left p-3 mb-2 rounded-lg hover:bg-teal-50 transition text-gray-700 hover:text-teal-700 border border-transparent hover:border-teal-200 flex items-center gap-3"
            >
              <FaSearch className="text-teal-600 flex-shrink-0" />
              <div>
                <div className="font-semibold text-sm mb-1">Evaluación</div>
                <div className="text-xs text-gray-500">Información sobre evaluación</div>
              </div>
            </button>
            
            <button
              onClick={() => handleTemplateClick("¡Hola! Necesito información sobre orientación vocacional.")}
              className="w-full text-left p-3 mb-2 rounded-lg hover:bg-teal-50 transition text-gray-700 hover:text-teal-700 border border-transparent hover:border-teal-200 flex items-center gap-3"
            >
              <FaBullseye className="text-teal-600 flex-shrink-0" />
              <div>
                <div className="font-semibold text-sm mb-1">Orientación Vocacional</div>
                <div className="text-xs text-gray-500">Ayuda para decisiones profesionales</div>
              </div>
            </button>
            
            <button
              onClick={() => handleTemplateClick("¡Hola! Me gustaría recibir más información sobre los servicios disponibles.")}
              className="w-full text-left p-3 rounded-lg hover:bg-teal-50 transition text-gray-700 hover:text-teal-700 border border-transparent hover:border-teal-200 flex items-center gap-3"
            >
              <FaInfoCircle className="text-teal-600 flex-shrink-0" />
              <div>
                <div className="font-semibold text-sm mb-1">Información General</div>
                <div className="text-xs text-gray-500">Conocer todos los servicios</div>
              </div>
            </button>
          </div>
        )}
        
        {/* Botón principal de WhatsApp */}
        <button
          onClick={handleWhatsAppClick}
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:bg-green-600 hover:scale-110"
          title="Contactar por WhatsApp"
        >
          <FaWhatsapp className="text-3xl" />
        </button>
      </div>
    </div>
  )
}

export default App
