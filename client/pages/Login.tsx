import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Heart, 
  Shield,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const { signIn, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await signIn(email, password);

      if (error) {
        toast({
          title: "Error al iniciar sesión",
          description: error.message === 'Invalid login credentials'
            ? 'Credenciales incorrectas. Verifica tu email y contraseña.'
            : error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "¡Bienvenido!",
          description: "Has iniciado sesión exitosamente"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Ocurrió un error inesperado. Intenta nuevamente.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-nutrikids-green-50 via-nutrikids-yellow-50 to-nutrikids-orange-50 transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />
      
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className={`text-center mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className={`bg-nutrikids-green-500 p-4 rounded-full w-fit mx-auto mb-4 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <User className="h-8 w-8 text-white" />
            </div>
            <h1 className={`text-3xl font-display font-bold text-nutrikids-green-800 mb-2 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              ¡Bienvenido de vuelta!
            </h1>
            <p className={`text-gray-600 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Accede a tu cuenta para gestionar las loncheras de tus hijos
            </p>
          </div>

          <Card className={`border-nutrikids-green-200 shadow-xl group hover:shadow-2xl transition-all duration-700 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: isLoaded ? '500ms' : '0ms' }}>
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-xl text-nutrikids-green-800 flex items-center justify-center space-x-2">
                <Heart className="h-5 w-5 text-nutrikids-orange-500 animate-pulse-soft" />
                <span>Iniciar Sesión</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className={`space-y-2 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '700ms' : '0ms' }}>
                  <Label htmlFor="email" className="text-nutrikids-green-700 font-medium">
                    Correo Electrónico
                  </Label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-nutrikids-green-500 transition-colors duration-300" />
                    <Input 
                      id="email"
                      type="email" 
                      placeholder="tu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 border-nutrikids-green-200 focus:border-nutrikids-green-400 focus:ring-nutrikids-green-400 transition-all duration-500 hover:border-nutrikids-green-300"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className={`space-y-2 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '800ms' : '0ms' }}>
                  <Label htmlFor="password" className="text-nutrikids-green-700 font-medium">
                    Contraseña
                  </Label>
                  <div className="relative group">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-nutrikids-green-500 transition-colors duration-300" />
                    <Input 
                      id="password"
                      type={showPassword ? "text" : "password"} 
                      placeholder="Tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 border-nutrikids-green-200 focus:border-nutrikids-green-400 focus:ring-nutrikids-green-400 transition-all duration-500 hover:border-nutrikids-green-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-nutrikids-green-500 transition-colors duration-300 hover:scale-110"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className={`flex items-center justify-between transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '900ms' : '0ms' }}>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={setRememberMe}
                      className="border-nutrikids-green-300 data-[state=checked]:bg-nutrikids-green-500"
                    />
                    <Label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer hover:text-nutrikids-green-600 transition-colors duration-300">
                      Recordarme
                    </Label>
                  </div>
                  <Link 
                    to="/recuperar-password" 
                    className="text-sm text-nutrikids-green-600 hover:text-nutrikids-green-700 hover:underline transition-all duration-300 hover:scale-105"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>

                {/* Login Button */}
                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className={`w-full bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold py-4 text-lg hover:scale-[1.02] transition-all duration-500 group disabled:opacity-50 disabled:cursor-not-allowed ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: isLoaded ? '1000ms' : '0ms', transitionDuration: '1000ms' }}
                >
                  <User className="mr-2 h-5 w-5 group-hover:animate-gentle-bounce" />
                  {loading ? 'Iniciando sesión...' : 'Acceder a mi Cuenta'}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-0.5 transition-transform duration-300" />
                </Button>
              </form>

              {/* Divider */}
              <div className={`relative transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: isLoaded ? '1100ms' : '0ms' }}>
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-nutrikids-green-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">o</span>
                </div>
              </div>

              {/* Security Info */}
              <div className={`bg-nutrikids-green-50 p-4 rounded-xl border border-nutrikids-green-200 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '1200ms' : '0ms' }}>
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-nutrikids-green-600 mt-0.5 animate-pulse-soft" />
                  <div>
                    <h4 className="font-medium text-nutrikids-green-800 text-sm">Acceso Seguro</h4>
                    <p className="text-xs text-nutrikids-green-600 mt-1">
                      Tu información está protegida con encriptación SSL de nivel bancario.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sign Up Link */}
              <div className={`text-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: isLoaded ? '1300ms' : '0ms' }}>
                <p className="text-gray-600 text-sm">
                  ¿Aún no tienes cuenta?{" "}
                  <Link 
                    to="/registro" 
                    className="text-nutrikids-orange-600 hover:text-nutrikids-orange-700 font-medium hover:underline transition-all duration-300 hover:scale-105 inline-block"
                  >
                    Regístrate aquí
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Access Features */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in [animation-delay:2400ms]">
            <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500 hover:scale-[1.02] group">
              <div className="flex items-center space-x-3">
                <div className="bg-nutrikids-orange-100 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-4 w-4 text-nutrikids-orange-600" />
                </div>
                <div>
                  <h3 className="font-medium text-nutrikids-green-800 text-sm">Panel de Control</h3>
                  <p className="text-xs text-gray-600">Gestiona las loncheras</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500 hover:scale-[1.02] group">
              <div className="flex items-center space-x-3">
                <div className="bg-nutrikids-green-100 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <HelpCircle className="h-4 w-4 text-nutrikids-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-nutrikids-green-800 text-sm">Soporte 24/7</h3>
                  <p className="text-xs text-gray-600">Estamos aquí para ayudarte</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 text-center animate-slide-up [animation-delay:2600ms]">
            <div className="flex justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1 hover:scale-105 transition-transform duration-300">
                <Heart className="h-4 w-4 text-nutrikids-orange-500 animate-pulse-soft" />
                <span>500+ familias activas</span>
              </div>
              <div className="flex items-center space-x-1 hover:scale-105 transition-transform duration-300">
                <Shield className="h-4 w-4 text-nutrikids-green-500" />
                <span>100% seguro</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
