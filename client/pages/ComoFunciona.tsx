import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  UserPlus, 
  CreditCard, 
  ChefHat, 
  MapPin, 
  Heart, 
  CheckCircle, 
  Clock, 
  Star,
  ArrowRight,
  Smartphone,
  Calendar,
  Truck,
  Users,
  Shield,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ComoFunciona() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`min-h-screen bg-white transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-nutrikids-green-50 via-nutrikids-yellow-50 to-nutrikids-orange-50 py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Badge className="bg-nutrikids-orange-100 text-nutrikids-orange-700 border-nutrikids-orange-200 mb-6 hover:scale-[1.02] transition-transform duration-500">
              🚀 Proceso Simple y Rápido
            </Badge>
            <h1 className={`text-4xl lg:text-6xl font-display font-bold text-nutrikids-green-800 mb-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              ¿Cómo Funciona <span className="text-nutrikids-orange-600 hover:animate-icon-pulse cursor-default">NutriKids</span>?
            </h1>
            <p className={`text-xl text-gray-600 max-w-3xl mx-auto mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              En solo 4 pasos simples, transformamos la manera en que preparas las loncheras de tus hijos.
              Desde el registro hasta la entrega diaria, todo está diseñado para tu comodidad.
            </p>
            <div className={`transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Button 
                size="lg" 
                className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold px-8 py-4 text-lg hover:scale-[1.02] transition-all duration-500 group"
                asChild
              >
                <Link to="/registro">
                  Comenzar Ahora
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-0.5 transition-transform duration-300" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-nutrikids-green-800 mb-4">
              Solo 4 Pasos para Empezar
            </h2>
            <p className="text-xl text-gray-600">
              Un proceso diseñado para ser simple, rápido y completamente seguro
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
            {/* Connection Lines for Desktop */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-nutrikids-green-200 via-nutrikids-orange-200 to-nutrikids-green-200 z-0"></div>
            
            {/* Step 1: Registro */}
            <div className={`relative z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '200ms' : '0ms' }}>
              <Card className="text-center p-8 border-2 border-nutrikids-green-200 hover:border-nutrikids-green-400 hover:shadow-xl transition-all duration-700 hover:-translate-y-1 group">
                <CardContent className="space-y-6">
                  <div className="relative">
                    <div className="bg-nutrikids-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-500">
                      <UserPlus className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-gentle-bounce">
                      1
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold text-nutrikids-green-800">
                    Regístrate
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Completa el formulario con los datos de tu familia y las preferencias alimentarias de tu hijo/a.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center justify-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>3 minutos</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Shield className="h-3 w-3" />
                      <span>100% Seguro</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 2: Pago */}
            <div className={`relative z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '400ms' : '0ms' }}>
              <Card className="text-center p-8 border-2 border-nutrikids-orange-200 hover:border-nutrikids-orange-400 hover:shadow-xl transition-all duration-700 hover:-translate-y-1 group">
                <CardContent className="space-y-6">
                  <div className="relative">
                    <div className="bg-nutrikids-orange-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-500">
                      <CreditCard className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-gentle-bounce">
                      2
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold text-nutrikids-orange-800">
                    Realiza el Pago
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Pago seguro de S/ 200 mensual. Aceptamos todas las tarjetas y próximamente Yape/Plin.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center justify-center space-x-1">
                      <Shield className="h-3 w-3" />
                      <span>Pago Encriptado</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <CheckCircle className="h-3 w-3" />
                      <span>Sin Permanencia</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 3: Personalización */}
            <div className={`relative z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '600ms' : '0ms' }}>
              <Card className="text-center p-8 border-2 border-nutrikids-yellow-200 hover:border-nutrikids-yellow-400 hover:shadow-xl transition-all duration-700 hover:-translate-y-1 group">
                <CardContent className="space-y-6">
                  <div className="relative">
                    <div className="bg-nutrikids-yellow-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-500">
                      <ChefHat className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-gentle-bounce">
                      3
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold text-nutrikids-yellow-800">
                    Personaliza el Menú
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Accede a tu panel y elige entre 3 opciones de cada categoría: platos, acompañamientos, frutas y bebidas.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center justify-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>Semanal</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Heart className="h-3 w-3" />
                      <span>A tu Gusto</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Step 4: Entrega */}
            <div className={`relative z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '800ms' : '0ms' }}>
              <Card className="text-center p-8 border-2 border-nutrikids-green-200 hover:border-nutrikids-green-400 hover:shadow-xl transition-all duration-700 hover:-translate-y-1 group">
                <CardContent className="space-y-6">
                  <div className="relative">
                    <div className="bg-nutrikids-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-500">
                      <Truck className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold animate-gentle-bounce">
                      4
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold text-nutrikids-green-800">
                    Recibe Diariamente
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Entregamos directamente en el colegio cada mañana. Tu hijo/a tendrá su lonchera personalizada lista.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center justify-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>Puntual</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Award className="h-3 w-3" />
                      <span>Fresco del Día</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Process */}
      <section className="py-20 bg-nutrikids-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-nutrikids-green-800 mb-4">
              Detalles del Proceso
            </h2>
            <p className="text-xl text-gray-600">
              Conoce exactamente qué sucede en cada paso de nuestro servicio
            </p>
          </div>

          <div className="space-y-16">
            {/* Registro Detallado */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '200ms' : '0ms' }}>
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-nutrikids-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center">
                    <UserPlus className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-nutrikids-green-800">
                    Registro Completo y Seguro
                  </h3>
                </div>
                <p className="text-gray-600 text-lg">
                  Nuestro formulario de registro está diseñado para conocer exactamente las necesidades 
                  de tu familia y las preferencias de tu hijo/a.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500">
                    <h4 className="font-semibold text-nutrikids-green-800 mb-2">Datos del Padre/Madre</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Información de contacto</li>
                      <li>• Datos de facturación</li>
                      <li>• Preferencias de comunicación</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500">
                    <h4 className="font-semibold text-nutrikids-green-800 mb-2">Datos del Hijo/a</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Información básica y edad</li>
                      <li>• Colegio y horarios</li>
                      <li>• Alergias y restricciones</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-green-200 hover:shadow-xl transition-shadow duration-700">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tiempo estimado:</span>
                    <Badge className="bg-nutrikids-green-100 text-nutrikids-green-800">3-5 minutos</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Seguridad:</span>
                    <div className="flex items-center space-x-1">
                      <Shield className="h-4 w-4 text-nutrikids-green-500" />
                      <span className="text-sm text-nutrikids-green-700">SSL Encriptado</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Validación:</span>
                    <Badge className="bg-nutrikids-yellow-100 text-nutrikids-yellow-800">Instantánea</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Personalización Detallada */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '400ms' : '0ms' }}>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-orange-200 hover:shadow-xl transition-shadow duration-700 order-2 lg:order-1">
                <h4 className="font-display font-bold text-xl text-nutrikids-orange-800 mb-6">Opciones de Personalización</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="bg-nutrikids-green-100 p-3 rounded-xl mb-3">
                      <ChefHat className="h-6 w-6 text-nutrikids-green-600 mx-auto" />
                    </div>
                    <p className="font-medium text-nutrikids-green-800">3 Platos Principales</p>
                    <p className="text-xs text-gray-600">Opciones variadas</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-nutrikids-orange-100 p-3 rounded-xl mb-3">
                      <Smartphone className="h-6 w-6 text-nutrikids-orange-600 mx-auto" />
                    </div>
                    <p className="font-medium text-nutrikids-orange-800">3 Acompañamientos</p>
                    <p className="text-xs text-gray-600">Complementos nutritivos</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-nutrikids-yellow-100 p-3 rounded-xl mb-3">
                      <Heart className="h-6 w-6 text-nutrikids-yellow-600" />
                    </div>
                    <p className="font-medium text-nutrikids-yellow-800">3 Frutas Frescas</p>
                    <p className="text-xs text-gray-600">Temporada y frescas</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-nutrikids-green-100 p-3 rounded-xl mb-3">
                      <Star className="h-6 w-6 text-nutrikids-green-600" />
                    </div>
                    <p className="font-medium text-nutrikids-green-800">3 Bebidas Naturales</p>
                    <p className="text-xs text-gray-600">Sin azúcar añadida</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6 order-1 lg:order-2">
                <div className="flex items-center space-x-3">
                  <div className="bg-nutrikids-orange-500 text-white rounded-full w-12 h-12 flex items-center justify-center">
                    <ChefHat className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-nutrikids-orange-800">
                    Personalización Total
                  </h3>
                </div>
                <p className="text-gray-600 text-lg">
                  Una vez que realizas el pago, accedes a tu panel personalizado donde puedes 
                  elegir exactamente qué quieres que contenga la lonchera de tu hijo/a cada semana.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-300">
                    <CheckCircle className="h-5 w-5 text-nutrikids-orange-500" />
                    <span className="text-gray-700">Selección semanal de opciones</span>
                  </div>
                  <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-300">
                    <CheckCircle className="h-5 w-5 text-nutrikids-orange-500" />
                    <span className="text-gray-700">Cambios hasta las 8 PM del día anterior</span>
                  </div>
                  <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-300">
                    <CheckCircle className="h-5 w-5 text-nutrikids-orange-500" />
                    <span className="text-gray-700">Historial de preferencias guardado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Entrega Detallada */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '600ms' : '0ms' }}>
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-nutrikids-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center">
                    <Truck className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-nutrikids-green-800">
                    Entrega Confiable
                  </h3>
                </div>
                <p className="text-gray-600 text-lg">
                  Nuestro equipo se encarga de entregar las loncheras directamente en el colegio 
                  de tu hijo/a cada mañana, asegurando frescura y puntualidad.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500">
                    <h4 className="font-semibold text-nutrikids-green-800 mb-2">Horarios</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Entrega: 7:00 - 8:30 AM</li>
                      <li>• Coordinación con el colegio</li>
                      <li>• Confirmación de entrega</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500">
                    <h4 className="font-semibold text-nutrikids-green-800 mb-2">Calidad</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Preparación del día</li>
                      <li>• Empaque biodegradable</li>
                      <li>• Etiquetado personalizado</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-green-200 hover:shadow-xl transition-shadow duration-700">
                <div className="text-center space-y-4">
                  <div className="bg-nutrikids-green-100 p-4 rounded-full w-fit mx-auto">
                    <MapPin className="h-8 w-8 text-nutrikids-green-600" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-nutrikids-green-800">
                    Cobertura Actual
                  </h4>
                  <p className="text-gray-600">Atendemos los principales distritos de Lima</p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>• Miraflores</div>
                    <div>• San Isidro</div>
                    <div>• Surco</div>
                    <div>• La Molina</div>
                    <div>• San Borja</div>
                    <div>• Barranco</div>
                  </div>
                  <Badge className="bg-nutrikids-green-500 text-white">Expandiendo cobertura</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-3xl lg:text-4xl font-display font-bold text-nutrikids-green-800 mb-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Preguntas Frecuentes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className={`p-6 text-left border border-nutrikids-green-200 hover:shadow-lg transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '200ms' : '0ms' }}>
              <CardContent className="space-y-3">
                <h3 className="font-semibold text-nutrikids-green-800">¿Qué pasa si mi hijo/a no come algo?</h3>
                <p className="text-gray-600 text-sm">
                  Puedes cambiar las opciones hasta las 8 PM del día anterior. Además, guardamos un historial 
                  de preferencias para mejorar las recomendaciones.
                </p>
              </CardContent>
            </Card>

            <Card className={`p-6 text-left border border-nutrikids-orange-200 hover:shadow-lg transition-all duration-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '300ms' : '0ms' }}>
              <CardContent className="space-y-3">
                <h3 className="font-semibold text-nutrikids-orange-800">¿Qué pasa si el colegio cancela clases?</h3>
                <p className="text-gray-600 text-sm">
                  Nos coordinamos con los colegios y, en caso de cancelaciones, se reprograma automáticamente 
                  sin costo adicional.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 text-left border border-nutrikids-green-200 hover:shadow-lg transition-shadow duration-500 animate-slide-up [animation-delay:400ms]">
              <CardContent className="space-y-3">
                <h3 className="font-semibold text-nutrikids-green-800">¿Puedo cancelar en cualquier momento?</h3>
                <p className="text-gray-600 text-sm">
                  Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones. 
                  Solo necesitas avisar con 3 días de anticipación.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 text-left border border-nutrikids-yellow-200 hover:shadow-lg transition-shadow duration-500 animate-slide-up [animation-delay:500ms]">
              <CardContent className="space-y-3">
                <h3 className="font-semibold text-nutrikids-yellow-800">¿Cómo aseguran la calidad alimentaria?</h3>
                <p className="text-gray-600 text-sm">
                  Contamos con certificaciones sanitarias, preparación diaria en cocinas certificadas 
                  y seguimos estrictos protocolos de higiene.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-nutrikids-green-600 to-nutrikids-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            ¿Listo para <span className="text-nutrikids-yellow-300 animate-pulse-soft">Comenzar</span>?
          </h2>
          <p className="text-xl text-nutrikids-green-100 mb-8 max-w-2xl mx-auto">
            Únete a las familias que ya ahorran tiempo y cuidan la alimentación de sus hijos con NutriKids.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold px-8 py-4 text-lg hover:scale-[1.02] transition-all duration-500 group"
              asChild
            >
              <Link to="/registro">
                Registrarse Ahora - S/ 200/mes
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-nutrikids-green-700 px-8 py-4 text-lg hover:scale-[1.02] transition-all duration-500"
              asChild
            >
              <Link to="/">
                Conocer Más
              </Link>
            </Button>
          </div>

          <div className="mt-8 text-sm text-nutrikids-green-100 hover:scale-[1.02] transition-transform duration-500">
            ⭐ Proceso certificado • Más de 500 familias satisfechas • Servicio confiable
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
