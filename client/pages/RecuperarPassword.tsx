import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  ArrowLeft, 
  ArrowRight, 
  Shield, 
  CheckCircle,
  Clock,
  Lock
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RecuperarPassword() {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);

  const { resetPassword } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Por favor ingresa tu correo electrónico",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await resetPassword(email);

      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive"
        });
      } else {
        setEmailSent(true);
        toast({
          title: "¡Correo enviado!",
          description: "Revisa tu bandeja de entrada para restablecer tu contraseña"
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
            <div className={`bg-nutrikids-orange-500 p-4 rounded-full w-fit mx-auto mb-4 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h1 className={`text-3xl font-display font-bold text-nutrikids-green-800 mb-2 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {emailSent ? "¡Email Enviado!" : "Recuperar Contraseña"}
            </h1>
            <p className={`text-gray-600 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              {emailSent
                ? "Te hemos enviado las instrucciones a tu correo electrónico"
                : "Te enviaremos un enlace para restablecer tu contraseña"
              }
            </p>
          </div>

          {!emailSent ? (
            <Card className={`border-nutrikids-green-200 shadow-xl group hover:shadow-2xl transition-all duration-700 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: isLoaded ? '500ms' : '0ms' }}>
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-xl text-nutrikids-green-800 flex items-center justify-center space-x-2">
                  <Mail className="h-5 w-5 text-nutrikids-orange-500 animate-pulse-soft" />
                  <span>Recuperar Acceso</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Field */}
                  <div className="space-y-2 animate-slide-up [animation-delay:1000ms]">
                    <Label htmlFor="email" className="text-nutrikids-green-700 font-medium">
                      Correo Electrónico
                    </Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-nutrikids-green-500 transition-colors duration-300" />
                      <Input 
                        id="email"
                        type="email" 
                        placeholder="Ingresa tu email registrado"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="pl-10 border-nutrikids-green-200 focus:border-nutrikids-green-400 focus:ring-nutrikids-green-400 transition-all duration-500 hover:border-nutrikids-green-300"
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Usa el mismo email con el que te registraste en NutriKids
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit"
                    size="lg" 
                    className="w-full bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold py-4 text-lg hover:scale-[1.02] transition-all duration-500 group animate-slide-up [animation-delay:1200ms] disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!email || loading}
                  >
                    <Mail className="mr-2 h-5 w-5 group-hover:animate-gentle-bounce" />
                    {loading ? 'Enviando...' : 'Enviar Enlace de Recuperación'}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-0.5 transition-transform duration-300" />
                  </Button>
                </form>

                {/* Back to Login */}
                <div className="text-center animate-slide-up [animation-delay:1400ms]">
                  <Link 
                    to="/login" 
                    className="inline-flex items-center text-nutrikids-green-600 hover:text-nutrikids-green-700 text-sm hover:underline transition-all duration-300 hover:scale-105"
                  >
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Volver al Inicio de Sesión
                  </Link>
                </div>

                {/* Security Info */}
                <div className="bg-nutrikids-green-50 p-4 rounded-xl border border-nutrikids-green-200 animate-slide-up [animation-delay:1600ms]">
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-nutrikids-green-600 mt-0.5 animate-pulse-soft" />
                    <div>
                      <h4 className="font-medium text-nutrikids-green-800 text-sm">Proceso Seguro</h4>
                      <p className="text-xs text-nutrikids-green-600 mt-1">
                        El enlace de recuperación será válido por 1 hora y solo se puede usar una vez.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            // Success State
            <Card className="border-nutrikids-green-200 shadow-xl animate-scale-in group hover:shadow-2xl transition-shadow duration-700">
              <CardContent className="p-8 text-center space-y-6">
                <div className="bg-nutrikids-green-100 p-4 rounded-full w-fit mx-auto animate-gentle-bounce">
                  <CheckCircle className="h-8 w-8 text-nutrikids-green-600" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-nutrikids-green-800">
                    ¡Listo!
                  </h3>
                  <p className="text-gray-600">
                    Hemos enviado un enlace de recuperación a:
                  </p>
                  <p className="font-medium text-nutrikids-green-700">
                    {email}
                  </p>
                </div>

                <div className="bg-nutrikids-yellow-50 p-4 rounded-xl border border-nutrikids-yellow-200">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-nutrikids-yellow-600 mt-0.5" />
                    <div className="text-left">
                      <h4 className="font-medium text-nutrikids-yellow-800 text-sm">Próximos Pasos</h4>
                      <ul className="text-xs text-nutrikids-yellow-700 mt-1 space-y-1">
                        <li>1. Revisa tu bandeja de entrada</li>
                        <li>2. Haz clic en el enlace del email</li>
                        <li>3. Crea tu nueva contraseña</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    size="lg" 
                    className="w-full bg-nutrikids-green-500 hover:bg-nutrikids-green-600 text-white font-semibold py-3 hover:scale-[1.02] transition-all duration-500"
                    asChild
                  >
                    <Link to="/login">
                      Volver al Inicio de Sesión
                    </Link>
                  </Button>

                  <Button 
                    variant="outline"
                    size="sm" 
                    className="w-full border-nutrikids-orange-300 text-nutrikids-orange-700 hover:bg-nutrikids-orange-50 hover:scale-[1.02] transition-all duration-500"
                    onClick={() => {
                      setEmailSent(false);
                      setEmail("");
                    }}
                  >
                    Enviar a otro email
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Help Section */}
          <div className="mt-8 text-center animate-fade-in [animation-delay:1800ms]">
            <p className="text-sm text-gray-600 mb-4">
              ¿No recibes el email?
            </p>
            <div className="space-y-2 text-xs text-gray-500">
              <p>• Revisa tu carpeta de spam o correo no deseado</p>
              <p>• Verifica que el email esté escrito correctamente</p>
              <p>• El envío puede tardar hasta 5 minutos</p>
            </div>
            <div className="mt-4">
              <Link 
                to="/contacto" 
                className="text-nutrikids-green-600 hover:text-nutrikids-green-700 text-sm hover:underline transition-all duration-300"
              >
                ¿Necesitas ayuda? Contáctanos
              </Link>
            </div>
          </div>

          {/* Quick Access */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in [animation-delay:2000ms]">
            <div className="bg-white p-4 rounded-xl border border-nutrikids-green-200 hover:shadow-md transition-shadow duration-500 hover:scale-[1.02] group">
              <div className="text-center">
                <div className="bg-nutrikids-green-100 p-2 rounded-lg w-fit mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="h-4 w-4 text-nutrikids-green-600" />
                </div>
                <h3 className="font-medium text-nutrikids-green-800 text-sm">¿Nuevo en NutriKids?</h3>
                <Link 
                  to="/registro"
                  className="text-xs text-nutrikids-green-600 hover:underline"
                >
                  Crear cuenta nueva
                </Link>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-nutrikids-orange-200 hover:shadow-md transition-shadow duration-500 hover:scale-[1.02] group">
              <div className="text-center">
                <div className="bg-nutrikids-orange-100 p-2 rounded-lg w-fit mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-4 w-4 text-nutrikids-orange-600" />
                </div>
                <h3 className="font-medium text-nutrikids-orange-800 text-sm">Proceso Seguro</h3>
                <p className="text-xs text-nutrikids-orange-600">
                  Datos protegidos SSL
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
