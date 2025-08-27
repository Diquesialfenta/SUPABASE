import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Heart, 
  Star, 
  CheckCircle, 
  Users, 
  Apple,
  Coffee,
  Utensils,
  Shield,
  ArrowRight,
  UserPlus,
  ChefHat,
  Truck,
  Award,
  Target,
  Leaf
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DevBanner from "@/components/DevBanner";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Intersection observers for each section
  const heroSection = useIntersectionObserver({ threshold: 0.2 });
  const howItWorksSection = useIntersectionObserver({ threshold: 0.15 });
  const aboutSection = useIntersectionObserver({ threshold: 0.15 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  return (
    <div className={`min-h-screen bg-white transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />

      <div className="container mx-auto px-4 py-4">
        <DevBanner />
      </div>

      {/* SECCIÓN INICIO */}
      <section ref={heroSection.ref} id="inicio" className="relative bg-gradient-to-br from-nutrikids-green-50 via-nutrikids-yellow-50 to-nutrikids-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
              <div className="space-y-4">
                <Badge className="bg-nutrikids-orange-100 text-nutrikids-orange-700 border-nutrikids-orange-200 hover:scale-[1.02] transition-all duration-300">
                  ✨ Ahorra 2+ horas cada semana
                </Badge>
                <h1 className={`text-4xl lg:text-6xl font-display font-bold text-nutrikids-green-800 leading-tight transition-all duration-1000 delay-150 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  Loncheras <span className="text-nutrikids-orange-600">Nutritivas</span> para tus Hijos
                </h1>
                <p className={`text-xl text-gray-600 leading-relaxed transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  Preparamos loncheras balanceadas y deliciosas que llegan directo al colegio. 
                  Ahorra tiempo mientras cuidamos la alimentación de tus hijos.
                </p>
              </div>
              
              <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <Button 
                  size="lg" 
                  className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold px-8 py-4 text-lg hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group"
                  asChild
                >
                  <Link to="/registro">
                    <span>Comenzar por S/ 200/mes</span>
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-nutrikids-green-300 text-nutrikids-green-700 hover:bg-nutrikids-green-50 hover:border-nutrikids-green-400 px-8 py-4 hover:scale-[1.02] transition-all duration-300"
                  onClick={() => scrollToSection('como-funciona')}
                >
                  Ver Cómo Funciona
                </Button>
              </div>

              <div className={`flex items-center space-x-6 text-sm text-gray-600 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-nutrikids-yellow-500 fill-current" />
                  <span className="font-medium">4.9/5</span>
                  <span>(500+ familias)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield className="h-4 w-4 text-nutrikids-green-500" />
                  <span>100% Natural</span>
                </div>
              </div>
            </div>

            <div className={`relative transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-nutrikids-green-100 hover:shadow-3xl transition-all duration-500">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="font-display font-bold text-2xl text-nutrikids-green-800 mb-2">
                      Tu Lonchera de Hoy
                    </h3>
                    <p className="text-gray-600">Personalizada para tu hijo/a</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-nutrikids-green-50 p-4 rounded-xl text-center hover:bg-nutrikids-green-100 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                      <Utensils className="h-8 w-8 text-nutrikids-green-600 mx-auto mb-2" />
                      <p className="font-medium text-nutrikids-green-800">Sandwich Integral</p>
                      <p className="text-sm text-gray-600">Pollo y Vegetales</p>
                    </div>
                    <div className="bg-nutrikids-orange-50 p-4 rounded-xl text-center hover:bg-nutrikids-orange-100 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                      <Apple className="h-8 w-8 text-nutrikids-orange-600 mx-auto mb-2" />
                      <p className="font-medium text-nutrikids-orange-800">Fruta Fresca</p>
                      <p className="text-sm text-gray-600">Manzana Roja</p>
                    </div>
                    <div className="bg-nutrikids-yellow-50 p-4 rounded-xl text-center hover:bg-nutrikids-yellow-100 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                      <Coffee className="h-8 w-8 text-nutrikids-yellow-600 mx-auto mb-2" />
                      <p className="font-medium text-nutrikids-yellow-800">Bebida Natural</p>
                      <p className="text-sm text-gray-600">Refresco de Maracuyá</p>
                    </div>
                    <div className="bg-nutrikids-green-50 p-4 rounded-xl text-center hover:bg-nutrikids-green-100 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                      <Heart className="h-8 w-8 text-nutrikids-green-600 mx-auto mb-2" />
                      <p className="font-medium text-nutrikids-green-800">Snack Saludable</p>
                      <p className="text-sm text-gray-600">Mix de Frutos Secos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN CÓMO FUNCIONA */}
      <section ref={howItWorksSection.ref} id="como-funciona" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${howItWorksSection.isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-nutrikids-green-800 mb-6">
              ¿Cómo Funciona <span className="text-nutrikids-orange-600">NutriKids</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solo 4 pasos simples para transformar las mañanas de tu familia
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-nutrikids-green-200 via-nutrikids-orange-200 to-nutrikids-green-200 z-0"></div>
            
            {/* Step 1 */}
            <div className="relative z-10">
              <Card className="text-center p-6 border-2 border-nutrikids-green-200 hover:border-nutrikids-green-400 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <CardContent className="space-y-4">
                  <div className="relative">
                    <div className="bg-nutrikids-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:scale-105 transition-transform duration-300">
                      <UserPlus className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                  </div>
                  <h3 className="text-lg font-display font-bold text-nutrikids-green-800">Regístrate</h3>
                  <p className="text-gray-600 text-sm">Completa el formulario con las preferencias de tu hijo/a en 3 minutos</p>
                </CardContent>
              </Card>
            </div>

            {/* Step 2 */}
            <div className="relative z-10">
              <Card className="text-center p-6 border-2 border-nutrikids-orange-200 hover:border-nutrikids-orange-400 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <CardContent className="space-y-4">
                  <div className="relative">
                    <div className="bg-nutrikids-orange-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:scale-105 transition-transform duration-300">
                      <ChefHat className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                  </div>
                  <h3 className="text-lg font-display font-bold text-nutrikids-orange-800">Personaliza</h3>
                  <p className="text-gray-600 text-sm">Elige entre 3 opciones de platos, frutas y bebidas cada semana</p>
                </CardContent>
              </Card>
            </div>

            {/* Step 3 */}
            <div className="relative z-10">
              <Card className="text-center p-6 border-2 border-nutrikids-yellow-200 hover:border-nutrikids-yellow-400 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <CardContent className="space-y-4">
                  <div className="relative">
                    <div className="bg-nutrikids-yellow-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:scale-105 transition-transform duration-300">
                      <Clock className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                  </div>
                  <h3 className="text-lg font-display font-bold text-nutrikids-yellow-800">Prepara tu Día</h3>
                  <p className="text-gray-600 text-sm">Nosotros preparamos las loncheras frescas cada mañana</p>
                </CardContent>
              </Card>
            </div>

            {/* Step 4 */}
            <div className="relative z-10">
              <Card className="text-center p-6 border-2 border-nutrikids-green-200 hover:border-nutrikids-green-400 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <CardContent className="space-y-4">
                  <div className="relative">
                    <div className="bg-nutrikids-green-500 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 hover:scale-105 transition-transform duration-300">
                      <Truck className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-nutrikids-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      4
                    </div>
                  </div>
                  <h3 className="text-lg font-display font-bold text-nutrikids-green-800">Entrega Directa</h3>
                  <p className="text-gray-600 text-sm">Tu hijo/a recibe su lonchera personalizada en el colegio</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="mt-16 max-w-lg mx-auto">
            <div className="bg-gradient-to-br from-nutrikids-green-50 to-nutrikids-orange-50 p-8 rounded-3xl border-2 border-nutrikids-green-200 hover:shadow-2xl transition-all duration-500 text-center">
              <Badge className="bg-nutrikids-orange-500 text-white px-4 py-2 text-sm font-semibold mb-6">
                🔥 PLAN ÚNICO
              </Badge>
              
              <div className="mb-6">
                <div className="text-5xl font-display font-bold text-nutrikids-green-800">S/ 200</div>
                <div className="text-lg text-gray-600">por mes</div>
                <div className="text-sm text-gray-500">≈ S/ 10 por día escolar</div>
              </div>

              <div className="space-y-3 text-left mb-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0" />
                  <span className="text-gray-700">20 loncheras completas por mes</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Personalización total del menú</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Entrega directa al colegio</span>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold py-4 text-lg hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group"
                asChild
              >
                <Link to="/registro">
                  <span>Comenzar Ahora</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN SOBRE NOSOTROS */}
      <section ref={aboutSection.ref} id="sobre-nosotros" className="py-20 bg-nutrikids-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${aboutSection.isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-nutrikids-green-800 mb-6">
              Sobre <span className="text-nutrikids-orange-600">Nosotros</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos un equipo comprometido con la nutrición infantil y el bienestar familiar
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-nutrikids-green-800">
                Nuestra Misión
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Revolucionar la alimentación infantil en Perú, ofreciendo loncheras nutritivas, 
                personalizadas y convenientes que permitan a las familias ahorrar tiempo mientras 
                garantizan una alimentación balanceada para sus hijos.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Target className="h-6 w-6 text-nutrikids-green-500" />
                  <span className="text-gray-700 font-medium">Nutrición Balanceada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Heart className="h-6 w-6 text-nutrikids-orange-500" />
                  <span className="text-gray-700 font-medium">Calidad Premium</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-nutrikids-yellow-600" />
                  <span className="text-gray-700 font-medium">Enfoque Familiar</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Leaf className="h-6 w-6 text-nutrikids-green-500" />
                  <span className="text-gray-700 font-medium">Ingredientes Naturales</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-green-200">
              <div className="text-center space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-nutrikids-green-800">500+</div>
                    <div className="text-sm text-gray-600">Familias</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-nutrikids-orange-800">10k+</div>
                    <div className="text-sm text-gray-600">Loncheras</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-nutrikids-yellow-800">4.9</div>
                    <div className="text-sm text-gray-600">Calificación</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-display font-bold text-xl text-nutrikids-green-800">
                    Nuestro Equipo
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-nutrikids-green-500" />
                      <span className="text-gray-700">Nutricionistas Certificados</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ChefHat className="h-4 w-4 text-nutrikids-orange-500" />
                      <span className="text-gray-700">Chefs Especializados</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-nutrikids-yellow-600" />
                      <span className="text-gray-700">Control de Calidad</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-nutrikids-green-500" />
                      <span className="text-gray-700">Atención al Cliente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-orange-200 max-w-2xl mx-auto">
              <h3 className="text-2xl font-display font-bold text-nutrikids-green-800 mb-4">
                ¿Listo para Comenzar?
              </h3>
              <p className="text-gray-600 mb-6">
                Únete a las 500+ familias que ya confían en NutriKids para la alimentación de sus hijos
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold px-8 py-4 text-lg hover:scale-[1.02] transition-all duration-300 group"
                  asChild
                >
                  <Link to="/registro">
                    <span>Registrarse Ahora</span>
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-nutrikids-green-300 text-nutrikids-green-700 hover:bg-nutrikids-green-50 px-8 py-4 text-lg hover:scale-[1.02] transition-all duration-300"
                  onClick={() => scrollToSection('como-funciona')}
                >
                  Ver Cómo Funciona
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
