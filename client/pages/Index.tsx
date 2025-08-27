import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Heart, 
  Star, 
  CheckCircle, 
  Users, 
  Calendar,
  Apple,
  Coffee,
  Utensils,
  Shield,
  TrendingUp,
  ArrowRight,
  Play
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Index() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Prevent animation flicker by waiting for initial render
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`min-h-screen bg-white transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-nutrikids-green-50 via-nutrikids-yellow-50 to-nutrikids-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
              <div className="space-y-4">
                <Badge className="bg-nutrikids-orange-100 text-nutrikids-orange-700 border-nutrikids-orange-200 hover:scale-[1.02] transition-all duration-300 hover:shadow-sm">
                  ✨ Ahorra 2+ horas cada semana
                </Badge>
                <h1 className={`text-4xl lg:text-6xl font-display font-bold text-nutrikids-green-800 leading-tight transition-all duration-1000 delay-150 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  Loncheras <span className="text-nutrikids-orange-600 hover:animate-icon-pulse cursor-default">Nutritivas</span> para tus Hijos
                </h1>
                <p className={`text-xl text-gray-600 leading-relaxed transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  Olvídate del estrés matutino. Nosotros preparamos loncheras balanceadas y deliciosas 
                  para que tus hijos tengan la energía que necesitan, mientras tú ahorras tiempo valioso.
                </p>
              </div>
              
              <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <Button 
                  size="lg" 
                  className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold px-8 py-4 text-lg hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
                  asChild
                >
                  <Link to="/registro">
                    <span className="relative z-10">Comenzar por S/ 200/mes</span>
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-nutrikids-orange-600 to-nutrikids-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-nutrikids-green-300 text-nutrikids-green-700 hover:bg-nutrikids-green-50 hover:border-nutrikids-green-400 px-8 py-4 hover:scale-[1.02] hover:shadow-md transition-all duration-300 group">
                  <Play className="mr-2 h-5 w-5 group-hover:animate-icon-pulse transition-all duration-300" />
                  Ver Cómo Funciona
                </Button>
              </div>

              <div className={`flex items-center space-x-6 text-sm text-gray-600 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-center space-x-1 hover:scale-[1.02] transition-transform duration-300 cursor-default">
                  <Star className="h-4 w-4 text-nutrikids-yellow-500 fill-current hover:animate-icon-float" />
                  <span className="font-medium">4.9/5</span>
                  <span>(500+ familias)</span>
                </div>
                <div className="flex items-center space-x-1 hover:scale-[1.02] transition-transform duration-300 cursor-default">
                  <Shield className="h-4 w-4 text-nutrikids-green-500 hover:animate-icon-pulse" />
                  <span>100% Natural</span>
                </div>
              </div>
            </div>

            <div className={`relative transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-nutrikids-green-100 hover:shadow-3xl transition-all duration-500 group">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="font-display font-bold text-2xl text-nutrikids-green-800 mb-2 group-hover:text-nutrikids-green-700 transition-colors duration-300">
                      Tu Lonchera de Hoy
                    </h3>
                    <p className="text-gray-600">Personalizada para Sofía, 8 años</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-nutrikids-green-50 p-4 rounded-xl text-center hover:bg-nutrikids-green-100 transition-all duration-300 hover:scale-[1.02] hover:shadow-sm group cursor-pointer">
                      <Utensils className="h-8 w-8 text-nutrikids-green-600 mx-auto mb-2 group-hover:animate-subtle-shake transition-all duration-300" />
                      <p className="font-medium text-nutrikids-green-800">Sandwich Integral</p>
                      <p className="text-sm text-gray-600">Pollo y Vegetales</p>
                    </div>
                    <div className="bg-nutrikids-orange-50 p-4 rounded-xl text-center hover:bg-nutrikids-orange-100 transition-all duration-300 hover:scale-[1.02] hover:shadow-sm group cursor-pointer">
                      <Apple className="h-8 w-8 text-nutrikids-orange-600 mx-auto mb-2 group-hover:animate-smooth-bounce transition-all duration-300" />
                      <p className="font-medium text-nutrikids-orange-800">Fruta Fresca</p>
                      <p className="text-sm text-gray-600">Manzana Roja</p>
                    </div>
                    <div className="bg-nutrikids-yellow-50 p-4 rounded-xl text-center hover:bg-nutrikids-yellow-100 transition-all duration-300 hover:scale-[1.02] hover:shadow-sm group cursor-pointer">
                      <Coffee className="h-8 w-8 text-nutrikids-yellow-600 mx-auto mb-2 group-hover:animate-icon-pulse transition-all duration-300" />
                      <p className="font-medium text-nutrikids-yellow-800">Bebida Natural</p>
                      <p className="text-sm text-gray-600">Refresco de Maracuyá</p>
                    </div>
                    <div className="bg-nutrikids-green-50 p-4 rounded-xl text-center hover:bg-nutrikids-green-100 transition-all duration-300 hover:scale-[1.02] hover:shadow-sm group cursor-pointer">
                      <Heart className="h-8 w-8 text-nutrikids-green-600 mx-auto mb-2 group-hover:animate-icon-float transition-all duration-300" />
                      <p className="font-medium text-nutrikids-green-800">Snack Saludable</p>
                      <p className="text-sm text-gray-600">Mix de Frutos Secos</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-nutrikids-orange-500 text-white p-3 rounded-full animate-icon-float hover:animate-icon-pulse cursor-pointer hover:scale-110 transition-transform duration-300">
                <Heart className="h-6 w-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-nutrikids-yellow-500 text-white p-3 rounded-full animate-smooth-bounce hover:animate-icon-pulse cursor-pointer hover:scale-110 transition-transform duration-300">
                <Star className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-nutrikids-green-800 mb-6 hover:text-nutrikids-green-700 transition-colors duration-300">
              Sabemos lo <span className="text-nutrikids-orange-600 hover:animate-icon-pulse cursor-default">Difícil</span> que es
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada mañana es una carrera contra el tiempo. Entre el trabajo, las responsabilidades 
              del hogar y preparar a los niños para el colegio...
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center border-2 border-gray-100 hover:border-nutrikids-orange-200 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 group cursor-pointer">
              <CardContent className="space-y-4">
                <div className="bg-red-100 p-4 rounded-full w-fit mx-auto group-hover:scale-110 transition-transform duration-300 group-hover:bg-red-200">
                  <Clock className="h-8 w-8 text-red-600 group-hover:animate-subtle-shake" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-800 group-hover:text-nutrikids-green-800 transition-colors duration-300">
                  Falta de Tiempo
                </h3>
                <p className="text-gray-600">
                  Entre el trabajo y las responsabilidades, preparar una lonchera nutritiva cada día se vuelve un desafío.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center border-2 border-gray-100 hover:border-nutrikids-orange-200 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 group cursor-pointer">
              <CardContent className="space-y-4">
                <div className="bg-orange-100 p-4 rounded-full w-fit mx-auto group-hover:scale-110 transition-transform duration-300 group-hover:bg-orange-200">
                  <TrendingUp className="h-8 w-8 text-orange-600 group-hover:animate-icon-float" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-800 group-hover:text-nutrikids-green-800 transition-colors duration-300">
                  Opciones No Saludables
                </h3>
                <p className="text-gray-600">
                  Galletas y comida procesada se vuelven la opción rápida, pero no la más nutritiva para el desarrollo.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 text-center border-2 border-gray-100 hover:border-nutrikids-orange-200 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 group cursor-pointer">
              <CardContent className="space-y-4">
                <div className="bg-purple-100 p-4 rounded-full w-fit mx-auto group-hover:scale-110 transition-transform duration-300 group-hover:bg-purple-200">
                  <Users className="h-8 w-8 text-purple-600 group-hover:animate-icon-pulse" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-800 group-hover:text-nutrikids-green-800 transition-colors duration-300">
                  Estrés Familiar
                </h3>
                <p className="text-gray-600">
                  Las mañanas se vuelven estresantes, afectando el bienestar de toda la familia antes de empezar el día.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-display font-bold text-nutrikids-green-800 mb-4 hover:scale-[1.02] transition-transform duration-300 cursor-default">
              Por eso creamos <span className="text-nutrikids-orange-600 hover:animate-icon-pulse">NutriKids</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Una solución que automatiza la preparación de loncheras nutritivas, 
              dándote tiempo de calidad con tu familia mientras cuidamos la alimentación de tus hijos.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-nutrikids-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-bold text-nutrikids-green-800 mb-6">
              ¿Por qué elegir <span className="text-nutrikids-orange-600 hover:animate-icon-pulse cursor-default">NutriKids</span>?
            </h2>
            <p className="text-xl text-gray-600">
              Ofrecemos más que solo comida: ofrecemos tranquilidad y tiempo de calidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-green-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group cursor-pointer">
              <div className="bg-nutrikids-green-100 p-3 rounded-xl w-fit mb-6 group-hover:scale-110 group-hover:bg-nutrikids-green-200 transition-all duration-300">
                <Clock className="h-8 w-8 text-nutrikids-green-600 group-hover:animate-subtle-shake" />
              </div>
              <h3 className="font-display font-bold text-xl text-nutrikids-green-800 mb-4 group-hover:text-nutrikids-green-700 transition-colors duration-300">
                Ahorro de Tiempo Excepcional
              </h3>
              <p className="text-gray-600 mb-4">
                Recupera más de 2 horas semanales que puedes invertir en tiempo de calidad con tus hijos.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-green-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-green-500 hover:animate-icon-pulse" />
                  <span>Sin compras de ingredientes</span>
                </li>
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-green-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-green-500 hover:animate-icon-pulse" />
                  <span>Sin preparación matutina</span>
                </li>
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-green-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-green-500 hover:animate-icon-pulse" />
                  <span>Entrega directa al colegio</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-orange-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group cursor-pointer">
              <div className="bg-nutrikids-orange-100 p-3 rounded-xl w-fit mb-6 group-hover:scale-110 group-hover:bg-nutrikids-orange-200 transition-all duration-300">
                <Heart className="h-8 w-8 text-nutrikids-orange-600 group-hover:animate-icon-float" />
              </div>
              <h3 className="font-display font-bold text-xl text-nutrikids-orange-800 mb-4 group-hover:text-nutrikids-orange-700 transition-colors duration-300">
                100% Personalizado
              </h3>
              <p className="text-gray-600 mb-4">
                Cada lonchera se adapta a los gustos y necesidades nutricionales de tu hijo.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-orange-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-orange-500 hover:animate-icon-pulse" />
                  <span>3 platos principales a elegir</span>
                </li>
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-orange-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-orange-500 hover:animate-icon-pulse" />
                  <span>3 acompañamientos diferentes</span>
                </li>
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-orange-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-orange-500 hover:animate-icon-pulse" />
                  <span>3 frutas y 3 bebidas naturales</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-nutrikids-yellow-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group cursor-pointer">
              <div className="bg-nutrikids-yellow-100 p-3 rounded-xl w-fit mb-6 group-hover:scale-110 group-hover:bg-nutrikids-yellow-200 transition-all duration-300">
                <Star className="h-8 w-8 text-nutrikids-yellow-600 group-hover:animate-smooth-bounce" />
              </div>
              <h3 className="font-display font-bold text-xl text-nutrikids-yellow-800 mb-4 group-hover:text-nutrikids-yellow-700 transition-colors duration-300">
                Calidad Premium
              </h3>
              <p className="text-gray-600 mb-4">
                Ingredientes frescos y preparación diaria con los más altos estándares de calidad.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-yellow-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-yellow-500 hover:animate-icon-pulse" />
                  <span>Ingredientes orgánicos</span>
                </li>
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-yellow-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-yellow-500 hover:animate-icon-pulse" />
                  <span>Sin conservantes artificiales</span>
                </li>
                <li className="flex items-center space-x-2 hover:scale-[1.02] transition-transform duration-200 hover:text-nutrikids-yellow-700 cursor-default">
                  <CheckCircle className="h-4 w-4 text-nutrikids-yellow-500 hover:animate-icon-pulse" />
                  <span>Preparación del día</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-nutrikids-green-800 mb-6">
            Un Plan <span className="text-nutrikids-orange-600 hover:animate-icon-pulse cursor-default">Simple y Transparente</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Todo incluido por S/ 200 al mes. Sin sorpresas, sin costos ocultos.
          </p>

          <div className="bg-gradient-to-br from-nutrikids-green-50 to-nutrikids-orange-50 p-8 rounded-3xl border-2 border-nutrikids-green-200 max-w-lg mx-auto hover:shadow-2xl hover:border-nutrikids-green-300 transition-all duration-500 group cursor-pointer">
            <div className="text-center space-y-6">
              <Badge className="bg-nutrikids-orange-500 text-white px-4 py-2 text-sm font-semibold hover:bg-nutrikids-orange-600 hover:scale-105 transition-all duration-300 hover:animate-icon-pulse">
                🔥 PLAN POPULAR
              </Badge>
              
              <div className="group-hover:scale-[1.02] transition-transform duration-300">
                <div className="text-5xl font-display font-bold text-nutrikids-green-800 group-hover:text-nutrikids-green-700 transition-colors duration-300">
                  S/ 200
                </div>
                <div className="text-lg text-gray-600">por mes</div>
                <div className="text-sm text-gray-500">≈ S/ 10 por día escolar</div>
              </div>

              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-200 hover:bg-white hover:bg-opacity-50 p-2 rounded-lg cursor-default">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0 hover:animate-icon-pulse" />
                  <span className="text-gray-700">20 loncheras completas por mes</span>
                </div>
                <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-200 hover:bg-white hover:bg-opacity-50 p-2 rounded-lg cursor-default">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0 hover:animate-icon-pulse" />
                  <span className="text-gray-700">Personalización total del menú</span>
                </div>
                <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-200 hover:bg-white hover:bg-opacity-50 p-2 rounded-lg cursor-default">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0 hover:animate-icon-pulse" />
                  <span className="text-gray-700">Entrega directa al colegio</span>
                </div>
                <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-200 hover:bg-white hover:bg-opacity-50 p-2 rounded-lg cursor-default">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0 hover:animate-icon-pulse" />
                  <span className="text-gray-700">Soporte nutricional incluido</span>
                </div>
                <div className="flex items-center space-x-3 hover:scale-[1.02] transition-transform duration-200 hover:bg-white hover:bg-opacity-50 p-2 rounded-lg cursor-default">
                  <CheckCircle className="h-5 w-5 text-nutrikids-green-500 flex-shrink-0 hover:animate-icon-pulse" />
                  <span className="text-gray-700">Garantía de satisfacción</span>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold py-4 text-lg hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
                asChild
              >
                <Link to="/registro">
                  <span className="relative z-10">Comenzar Ahora</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-nutrikids-orange-600 to-nutrikids-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </Button>

              <p className="text-xs text-gray-500">
                Cancela cuando quieras. Sin permanencia mínima.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-nutrikids-green-600 to-nutrikids-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6">
            Dale a tus Hijos la <span className="text-nutrikids-yellow-300 hover:animate-icon-pulse cursor-default">Energía</span> que Merecen
          </h2>
          <p className="text-xl text-nutrikids-green-100 mb-8 max-w-2xl mx-auto">
            Únete a más de 500 familias que ya confían en NutriKids para la alimentación 
            de sus hijos y han recuperado tiempo valioso para lo que realmente importa.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold px-8 py-4 text-lg hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
              asChild
            >
              <Link to="/registro">
                <span className="relative z-10">Registrarse Ahora - S/ 200/mes</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-nutrikids-orange-600 to-nutrikids-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-nutrikids-green-700 px-8 py-4 text-lg hover:scale-[1.02] hover:shadow-lg transition-all duration-300"
              asChild
            >
              <Link to="/como-funciona">
                Conocer Más
              </Link>
            </Button>
          </div>

          <div className="mt-8 text-sm text-nutrikids-green-100 hover:scale-[1.02] transition-transform duration-300 cursor-default">
            ⭐ 4.9/5 estrellas • 500+ familias satisfechas • Servicio en Lima Metropolitana
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
