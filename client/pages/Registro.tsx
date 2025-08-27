import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Shield, 
  Heart, 
  CheckCircle, 
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  ArrowRight
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Registro() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    // Parent info
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    parentDni: '',
    password: '',
    confirmPassword: '',
    // Child info
    childName: '',
    childAge: '',
    childSchool: '',
    childGrade: '',
    // Preferences
    allergies: '',
    dislikes: '',
    // Address
    address: '',
    district: '',
    reference: '',
    // Terms
    acceptTerms: false,
    acceptNewsletter: false
  });
  
  const { signUp, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);
  
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.parentName || !formData.parentEmail || !formData.password || !formData.childName) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos obligatorios",
        variant: "destructive"
      });
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Las contraseñas no coinciden",
        variant: "destructive"
      });
      return;
    }
    
    if (!formData.acceptTerms) {
      toast({
        title: "Error",
        description: "Debes aceptar los términos y condiciones",
        variant: "destructive"
      });
      return;
    }
    
    setLoading(true);
    try {
      const { error } = await signUp(formData.parentEmail, formData.password, {
        parent_name: formData.parentName,
        parent_phone: formData.parentPhone,
        parent_dni: formData.parentDni,
        child_name: formData.childName,
        child_age: formData.childAge,
        child_school: formData.childSchool,
        child_grade: formData.childGrade,
        allergies: formData.allergies,
        dislikes: formData.dislikes,
        address: formData.address,
        district: formData.district,
        reference: formData.reference,
        accept_newsletter: formData.acceptNewsletter
      });
      
      if (error) {
        toast({
          title: "Error al registrarse",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "¡Registro exitoso!",
          description: "Revisa tu email para confirmar tu cuenta"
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
    <div className={`min-h-screen bg-gradient-to-br from-nutrikids-green-50 to-nutrikids-orange-50 transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />
      
      <main className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h1 className={`text-4xl font-display font-bold text-nutrikids-green-800 mb-4 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Únete a <span className="text-nutrikids-orange-600">NutriKids</span>
            </h1>
            <p className={`text-xl text-gray-600 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Completa tu registro y comienza a ahorrar tiempo mientras cuidas la alimentación de tus hijos
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Registration Form */}
            <div className="lg:col-span-2">
              <Card className="border-nutrikids-green-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-nutrikids-green-800 flex items-center">
                    <User className="mr-3 h-6 w-6" />
                    Información de Registro
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Parent Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-nutrikids-green-700">
                        Datos del Padre/Madre
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="parent-name">Nombre Completo</Label>
                          <Input 
                            id="parent-name" 
                            placeholder="Ej: María González" 
                            value={formData.parentName}
                            onChange={(e) => handleInputChange('parentName', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="parent-email">Correo Electrónico</Label>
                          <Input 
                            id="parent-email" 
                            type="email" 
                            placeholder="maria@ejemplo.com" 
                            value={formData.parentEmail}
                            onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="parent-phone">Teléfono</Label>
                          <Input 
                            id="parent-phone" 
                            placeholder="+51 999 888 777" 
                            value={formData.parentPhone}
                            onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                          />
                        </div>
                        <div>
                          <Label htmlFor="parent-dni">DNI</Label>
                          <Input 
                            id="parent-dni" 
                            placeholder="12345678" 
                            value={formData.parentDni}
                            onChange={(e) => handleInputChange('parentDni', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="password">Contraseña</Label>
                          <Input 
                            id="password" 
                            type="password"
                            placeholder="Mínimo 6 caracteres" 
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                            required
                            minLength={6}
                          />
                        </div>
                        <div>
                          <Label htmlFor="confirm-password">Confirmar Contraseña</Label>
                          <Input 
                            id="confirm-password" 
                            type="password"
                            placeholder="Repetir contraseña" 
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Child Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-nutrikids-green-700">
                        Datos del Hijo/a
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="child-name">Nombre del Niño/a</Label>
                          <Input 
                            id="child-name" 
                            placeholder="Ej: Sofía González" 
                            value={formData.childName}
                            onChange={(e) => handleInputChange('childName', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="child-age">Edad</Label>
                          <Select value={formData.childAge} onValueChange={(value) => handleInputChange('childAge', value)}>
                            <SelectTrigger className="border-nutrikids-green-200 focus:border-nutrikids-green-400">
                              <SelectValue placeholder="Seleccionar edad" />
                            </SelectTrigger>
                            <SelectContent>
                              {[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(age => (
                                <SelectItem key={age} value={age.toString()}>{age} años</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="child-school">Colegio</Label>
                          <Input 
                            id="child-school" 
                            placeholder="Nombre del colegio" 
                            value={formData.childSchool}
                            onChange={(e) => handleInputChange('childSchool', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                          />
                        </div>
                        <div>
                          <Label htmlFor="child-grade">Grado</Label>
                          <Select value={formData.childGrade} onValueChange={(value) => handleInputChange('childGrade', value)}>
                            <SelectTrigger className="border-nutrikids-green-200 focus:border-nutrikids-green-400">
                              <SelectValue placeholder="Seleccionar grado" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="inicial-3">Inicial 3 años</SelectItem>
                              <SelectItem value="inicial-4">Inicial 4 años</SelectItem>
                              <SelectItem value="inicial-5">Inicial 5 años</SelectItem>
                              <SelectItem value="1-primaria">1° Primaria</SelectItem>
                              <SelectItem value="2-primaria">2° Primaria</SelectItem>
                              <SelectItem value="3-primaria">3° Primaria</SelectItem>
                              <SelectItem value="4-primaria">4° Primaria</SelectItem>
                              <SelectItem value="5-primaria">5° Primaria</SelectItem>
                              <SelectItem value="6-primaria">6° Primaria</SelectItem>
                              <SelectItem value="1-secundaria">1° Secundaria</SelectItem>
                              <SelectItem value="2-secundaria">2° Secundaria</SelectItem>
                              <SelectItem value="3-secundaria">3° Secundaria</SelectItem>
                              <SelectItem value="4-secundaria">4° Secundaria</SelectItem>
                              <SelectItem value="5-secundaria">5° Secundaria</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Allergies and Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-nutrikids-green-700">
                        Alergias y Preferencias Alimentarias
                      </h3>
                      <div className="space-y-3">
                        <Label>¿Tu hijo/a tiene alguna alergia alimentaria?</Label>
                        <Input 
                          placeholder="Ej: Nueces, lácteos, gluten (opcional)" 
                          value={formData.allergies}
                          onChange={(e) => handleInputChange('allergies', e.target.value)}
                          className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label>Alimentos que NO le gustan</Label>
                        <Input 
                          placeholder="Ej: Brócoli, pescado (opcional)" 
                          value={formData.dislikes}
                          onChange={(e) => handleInputChange('dislikes', e.target.value)}
                          className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-nutrikids-green-700">
                        Dirección de Entrega
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="address">Dirección Completa</Label>
                          <Input 
                            id="address" 
                            placeholder="Calle, número, distrito" 
                            value={formData.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="district">Distrito</Label>
                            <Select value={formData.district} onValueChange={(value) => handleInputChange('district', value)}>
                              <SelectTrigger className="border-nutrikids-green-200 focus:border-nutrikids-green-400">
                                <SelectValue placeholder="Seleccionar distrito" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="miraflores">Miraflores</SelectItem>
                                <SelectItem value="san-isidro">San Isidro</SelectItem>
                                <SelectItem value="surco">Surco</SelectItem>
                                <SelectItem value="la-molina">La Molina</SelectItem>
                                <SelectItem value="san-borja">San Borja</SelectItem>
                                <SelectItem value="barranco">Barranco</SelectItem>
                                <SelectItem value="magdalena">Magdalena</SelectItem>
                                <SelectItem value="otros">Otros distritos</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="reference">Referencia</Label>
                            <Input 
                              id="reference" 
                              placeholder="Ej: Frente al parque" 
                              value={formData.reference}
                              onChange={(e) => handleInputChange('reference', e.target.value)}
                              className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Terms and Conditions */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="terms" 
                          checked={formData.acceptTerms}
                          onCheckedChange={(checked) => handleInputChange('acceptTerms', checked)}
                        />
                        <Label htmlFor="terms" className="text-sm">
                          Acepto los{" "}
                          <Link to="/terminos" className="text-nutrikids-green-600 hover:underline">
                            términos y condiciones
                          </Link>{" "}
                          y la{" "}
                          <Link to="/privacidad" className="text-nutrikids-green-600 hover:underline">
                            política de privacidad
                          </Link>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="newsletter" 
                          checked={formData.acceptNewsletter}
                          onCheckedChange={(checked) => handleInputChange('acceptNewsletter', checked)}
                        />
                        <Label htmlFor="newsletter" className="text-sm">
                          Quiero recibir promociones y novedades por correo electrónico
                        </Label>
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Payment Summary */}
            <div className="lg:col-span-1">
              <div className="space-y-6 sticky top-6">
                <Card className={`border-nutrikids-orange-200 bg-gradient-to-br from-nutrikids-orange-50 to-nutrikids-yellow-50 transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: isLoaded ? '600ms' : '0ms' }}>
                  <CardHeader>
                    <CardTitle className="text-xl text-nutrikids-orange-800 flex items-center">
                      <CreditCard className="mr-3 h-5 w-5" />
                      Resumen del Plan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <Badge className="bg-nutrikids-orange-500 text-white mb-3">
                        SUSCRIPCIÓN MENSUAL
                      </Badge>
                      <div className="text-3xl font-display font-bold text-nutrikids-orange-800">
                        S/ 200
                      </div>
                      <div className="text-sm text-gray-600">por mes</div>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">20 loncheras/mes</span>
                        <span className="font-medium">S/ 200.00</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Entrega incluida</span>
                        <span className="font-medium text-nutrikids-green-600">Gratis</span>
                      </div>
                      <div className="border-t border-nutrikids-orange-200 pt-3">
                        <div className="flex items-center justify-between font-bold">
                          <span>Total mensual</span>
                          <span className="text-nutrikids-orange-800">S/ 200.00</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-gray-600">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-nutrikids-green-500" />
                        <span>Primer mes con 15% descuento</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-nutrikids-green-500" />
                        <span>Cancela cuando quieras</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-nutrikids-green-500" />
                        <span>Sin permanencia mínima</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className={`border-nutrikids-green-200 transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: isLoaded ? '800ms' : '0ms' }}>
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="bg-nutrikids-green-100 p-3 rounded-full w-fit mx-auto">
                        <Shield className="h-8 w-8 text-nutrikids-green-600" />
                      </div>
                      <h3 className="font-semibold text-nutrikids-green-800">
                        Pago 100% Seguro
                      </h3>
                      <p className="text-sm text-gray-600">
                        Procesamos tu pago de forma segura. Aceptamos todas las tarjetas de crédito y débito.
                      </p>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>• Visa, Mastercard, AMEX</div>
                        <div>• Yape y Plin próximamente</div>
                        <div>• Encriptación SSL</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button 
                  size="lg" 
                  type="submit"
                  onClick={handleSubmit}
                  className="w-full bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white font-semibold py-4"
                  disabled={loading}
                >
                  <Heart className="mr-2 h-5 w-5" />
                  {loading ? 'Registrando...' : 'Crear mi Cuenta'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-xs text-center text-gray-500">
                  Al continuar, serás redirigido a tu panel de control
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
