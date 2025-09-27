import { useState } from 'react'
import { 
  Menu, 
  X, 
  CheckCircle, 
  Star,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-react'
import feature1 from './assets/feature1.png'
import feature2 from './assets/feature2.png'
import feature3 from './assets/feature3.png'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-red-500">
                Bairu<span className="text-gray-800">.io</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            {/* <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-800 hover:text-red-500 transition-colors">Productos</a>
              <a href="#" className="text-gray-800 hover:text-red-500 transition-colors">Casos de uso</a>
              <a href="#" className="text-gray-800 hover:text-red-500 transition-colors">Precios</a>
              <a href="#" className="text-gray-800 hover:text-red-500 transition-colors">Blog</a>
              <a href="#" className="text-gray-800 hover:text-red-500 transition-colors">Contacto</a>
            </div> */}

            {/* CTA Buttons */}
            {/* <div className="hidden md:flex items-center space-x-4">
              <a href="#" className="text-gray-800 hover:text-red-500 transition-colors">Iniciar sesión</a>
              <a href="#" className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                Regístrate
              </a>
            </div> */}

            {/* Mobile menu button */}
            {/* <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-800 hover:text-red-500"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div> */}
          </div>
        </div>

        {/* Mobile Navigation */}
        {/* {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#" className="block px-3 py-2 text-gray-800 hover:text-red-500">Productos</a>
              <a href="#" className="block px-3 py-2 text-gray-800 hover:text-red-500">Casos de uso</a>
              <a href="#" className="block px-3 py-2 text-gray-800 hover:text-red-500">Precios</a>
              <a href="#" className="block px-3 py-2 text-gray-800 hover:text-red-500">Blog</a>
              <a href="#" className="block px-3 py-2 text-gray-800 hover:text-red-500">Contacto</a>
              <div className="border-t border-gray-100 pt-4">
                <a href="#" className="block px-3 py-2 text-gray-800 hover:text-red-500">Iniciar sesión</a>
                <a href="#" className="block px-3 py-2 bg-red-500 text-white rounded-lg mx-3 text-center">
                  Regístrate
                </a>
              </div>
            </div>
          </div>
        )} */}
      </nav>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Tu tienda online en WhatsApp,{' '}
              <span className="text-red-500">haz de cada chat una venta</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Tus clientes ya usan WhatsApp. Ahora pueden ordenar y pagar en segundos, sin intermediarios.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" className="bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors">
                Empieza ya!
              </a>
              <a href="#" className="border-2 border-red-500 text-red-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-50 transition-colors">
                Agenda un demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Feature 1 - Image Left, Content Right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="rounded-2xl p-8 flex items-center justify-center">
                  <img src={feature1} alt="Vende más sin depender de terceros" className="w130 h-130" />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Vende más, sin depender de terceros
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  Tus clientes ordenan sin descargar apps, y tú gestionas todo en un solo lugar.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Menú interactivo y fácil de actualizar</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Pedidos y confirmaciones instantáneas</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Pagos integrados con múltiples opciones</span>
                  </li>
                </ul>
                <a href="#" className="inline-flex items-center text-red-500 font-semibold text-lg hover:text-red-600 transition-colors">
                  Agenda un demo →
                </a>
              </div>
            </div>

            {/* Feature 2 - Content Left, Image Right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Haz que más clientes vuelvan, sin esfuerzo
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  Automatiza mensajes de seguimiento en WhatsApp para aumentar la recurrencia de tus clientes.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Campañas personalizadas según sus hábitos</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Recibe y gestiona reseñas en un solo lugar</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Aparece primero en Google sin necesidad de expertos</span>
                  </li>
                </ul>
                <a href="#" className="inline-flex items-center text-red-500 font-semibold text-lg hover:text-red-600 transition-colors">
                  Agenda un demo →
                </a>
              </div>
              <div>
                <div className="rounded-2xl p-8 flex items-center justify-center">
                  <img src={feature2} alt="Haz que más clientes vuelvan" className="w130 h-130" />
                </div>
              </div>
            </div>

            {/* Feature 3 - Image Left, Content Right */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="rounded-2xl p-8 flex items-center justify-center">
                  <img src={feature3} alt="Control total de tu restaurante" className="w130 h-130" />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Control total de tu restaurante, en un solo lugar
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  Optimiza operaciones, gestiona pedidos y obtén reportes desde cualquier dispositivo.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Aplicaciones de cajero y cocina</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Análisis de ventas y rendimiento de productos</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-800 text-lg">Gestión de inventarios y recetas</span>
                  </li>
                </ul>
                <a href="#" className="inline-flex items-center text-red-500 font-semibold text-lg hover:text-red-600 transition-colors">
                  Agenda un demo →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Historias de éxito</h2>
            <p className="text-xl text-gray-600">
              Experiencias Reales: ¿Cómo Bairu Transforma Restaurantes Latinos?
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-8 shadow-lg max-w-2xl mx-auto">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-lg text-gray-800 mb-4">
              "Bairu transformó completamente nuestro negocio. Ahora recibimos pedidos directamente por WhatsApp y nuestras ventas aumentaron un 40%."
            </blockquote>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-red-500 font-bold text-lg">H</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Hector</p>
                <p className="text-gray-600">Dueño de Xuxa's</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sin integraciones complicadas ni comisiones ocultas. Solo ventas directas y más clientes!
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                💪 100% optimizado para WhatsApp
              </h3>
              <p className="text-gray-600 mb-6">
                Tus clientes ya usan WhatsApp. Conviertes cada conversación en una oportunidad de venta. 
                Recibe pedidos sin fricción, responde automáticamente y fideliza con mensajes personalizados.
              </p>
              <div className="bg-red-50 p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">🤝 Menos costos, más ganancias</h4>
                <p className="text-gray-800">
                  Sin suscripciones costosas ni comisiones abusivas. Solo una tarifa fija por transacción desde 2%, 
                  sin costos ocultos ni sorpresas. Sin contratos, ni compromisos.
                </p>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                💪 Soporte dedicado
              </h3>
              <p className="text-gray-600 mb-6">
                No estás solo! Nuestro equipo te acompaña en cada paso con soporte especializado para 
                asegurarnos de que aproveches al máximo tu nueva tienda en WhatsApp.
              </p>
              <a href="#" className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors inline-block">
                Agenda un demo personalizado
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">¿Te quedaron dudas?</h2>
            <p className="text-xl text-gray-600">Aquí aclaramos todo rapidito</p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "¿Qué necesito para empezar?",
                answer: "Solo necesitas una cuenta de WhatsApp Business y tu menú. Cargas tus productos, conectas tu número y estás listo para recibir pedidos. Nosotros nos encargamos del resto."
              },
              {
                question: "¿Es complicado de configurar?",
                answer: "No. Bairu está diseñado para ser simple y directo. Puedes empezar a vender por WhatsApp en minutos, sin necesidad de desarrolladores o conocimientos técnicos. Nuestro equipo te acompaña en cada paso."
              },
              {
                question: "¿Puedo usar Bairu con mi sistema actual?",
                answer: "Sí. Puedes complementar tu sistema actual con nuestra solución de pedidos por WhatsApp, o bien usar Bairu como tu herramienta central. Nos adaptamos a tu operación."
              },
              {
                question: "¿Funciona para cualquier tipo de restaurante?",
                answer: "Sí. Desde taquerías hasta cafeterías gourmet. Si tienes un menú y clientes que usan WhatsApp, Bairu puede ayudarte a vender más y operar mejor."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transform transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">¿Tienes más preguntas?</h3>
            <p className="text-gray-600 mb-6">
              Ponte en contacto con nosotros, y aclararemos tus dudas a la brevedad.
            </p>
            <a href="#" className="text-red-500 font-semibold hover:text-red-600">
              Contacto →
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Agenda una demostración personalizada
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Descubre cómo Bairu puede transformar tu restaurante
          </p>
          <a href="#" className="bg-white text-red-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
            Agenda tu demo ahora
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-red-500 mb-4">Bairu.io</div>
              <p className="text-gray-400">
                Soluciones completas para restaurantes en Latinoamérica
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Productos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">POS</a></li>
                <li><a href="#" className="hover:text-white">KDS</a></li>
                <li><a href="#" className="hover:text-white">Kioscos</a></li>
                <li><a href="#" className="hover:text-white">E-commerce</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Precios</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contacto</a></li>
                <li><a href="#" className="hover:text-white">Términos de Servicio</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Síguenos</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contáctame</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">jose@bairu.io</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Bairu. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
