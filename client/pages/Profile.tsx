import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Save, 
  Edit,
  Camera,
  Shield,
  Bell,
  Calendar,
  Heart,
  ArrowLeft,
  Settings
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";

export default function Profile() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthenticatedLayout>
      <div className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al Dashboard
                  </Link>
                </Button>
                <div>
                  <h1 className="text-3xl font-display font-bold text-nutrikids-green-800">
                    Mi Perfil
                  </h1>
                  <p className="text-gray-600">
                    Gestiona tu información personal y preferencias
                  </p>
                </div>
              </div>
              <Button 
                onClick={() => setIsEditing(!isEditing)}
                className={`${isEditing ? 'bg-nutrikids-green-500 hover:bg-nutrikids-green-600' : 'bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600'} text-white`}
              >
                {isEditing ? (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Guardar
                  </>
                ) : (
                  <>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Profile Content */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Personal Information */}
              <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-green-800 flex items-center">
                    <User className="mr-3 h-5 w-5" />
                    Información Personal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="parent-name">Nombre Completo</Label>
                      <Input 
                        id="parent-name" 
                        placeholder="Tu nombre completo"
                        disabled={!isEditing}
                        className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="parent-email">Correo Electrónico</Label>
                      <Input 
                        id="parent-email" 
                        type="email"
                        placeholder="tu@email.com"
                        disabled={!isEditing}
                        className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="parent-phone">Teléfono</Label>
                      <Input 
                        id="parent-phone" 
                        placeholder="+51 999 888 777"
                        disabled={!isEditing}
                        className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="parent-dni">DNI</Label>
                      <Input 
                        id="parent-dni" 
                        placeholder="12345678"
                        disabled={!isEditing}
                        className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Child Information */}
              <Card className={`border-nutrikids-orange-200 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-orange-800 flex items-center">
                    <Heart className="mr-3 h-5 w-5" />
                    Información del Hijo/a
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="child-name">Nombre del Niño/a</Label>
                      <Input 
                        id="child-name" 
                        placeholder="Nombre de tu hijo/a"
                        disabled={!isEditing}
                        className="border-nutrikids-orange-200 focus:border-nutrikids-orange-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="child-age">Edad</Label>
                      <Select disabled={!isEditing}>
                        <SelectTrigger className="border-nutrikids-orange-200 focus:border-nutrikids-orange-400">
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
                        disabled={!isEditing}
                        className="border-nutrikids-orange-200 focus:border-nutrikids-orange-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="child-grade">Grado</Label>
                      <Select disabled={!isEditing}>
                        <SelectTrigger className="border-nutrikids-orange-200 focus:border-nutrikids-orange-400">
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
                </CardContent>
              </Card>

              {/* Food Preferences */}
              <Card className={`border-nutrikids-yellow-200 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-yellow-800 flex items-center">
                    <Heart className="mr-3 h-5 w-5" />
                    Preferencias Alimentarias
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="allergies">Alergias Alimentarias</Label>
                    <Textarea 
                      id="allergies" 
                      placeholder="Ej: Nueces, lácteos, gluten..."
                      disabled={!isEditing}
                      className="border-nutrikids-yellow-200 focus:border-nutrikids-yellow-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dislikes">Alimentos que NO le gustan</Label>
                    <Textarea 
                      id="dislikes" 
                      placeholder="Ej: Brócoli, pescado..."
                      disabled={!isEditing}
                      className="border-nutrikids-yellow-200 focus:border-nutrikids-yellow-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="preferences">Preferencias Especiales</Label>
                    <Textarea 
                      id="preferences" 
                      placeholder="Ej: Vegetariano, sin azúcar..."
                      disabled={!isEditing}
                      className="border-nutrikids-yellow-200 focus:border-nutrikids-yellow-400"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-green-800 flex items-center">
                    <MapPin className="mr-3 h-5 w-5" />
                    Dirección de Entrega
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="address">Dirección Completa</Label>
                    <Input 
                      id="address" 
                      placeholder="Calle, número, distrito"
                      disabled={!isEditing}
                      className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="district">Distrito</Label>
                      <Select disabled={!isEditing}>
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
                        disabled={!isEditing}
                        className="border-nutrikids-green-200 focus:border-nutrikids-green-400"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Profile Picture */}
              <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardContent className="p-6 text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-24 h-24 bg-nutrikids-green-100 rounded-full flex items-center justify-center mx-auto">
                      <User className="h-12 w-12 text-nutrikids-green-600" />
                    </div>
                    {isEditing && (
                      <button className="absolute bottom-0 right-0 bg-nutrikids-orange-500 text-white p-2 rounded-full hover:bg-nutrikids-orange-600 transition-colors duration-300">
                        <Camera className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <h3 className="font-semibold text-nutrikids-green-800 mb-1">
                    Foto de Perfil
                  </h3>
                  <p className="text-sm text-gray-600">
                    {isEditing ? 'Haz clic para cambiar' : 'Usuario NutriKids'}
                  </p>
                </CardContent>
              </Card>

              {/* Account Status */}
              <Card className={`border-nutrikids-orange-200 bg-nutrikids-orange-50 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-lg text-nutrikids-orange-800">
                    Estado de la Cuenta
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Estado:</span>
                    <Badge className="bg-nutrikids-green-500 text-white">
                      Activa
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Miembro desde:</span>
                    <span className="text-sm font-medium">-</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Última conexión:</span>
                    <span className="text-sm font-medium">-</span>
                  </div>
                </CardContent>
              </Card>

              {/* Account Settings */}
              <Card className={`border-nutrikids-yellow-200 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-lg text-nutrikids-yellow-800 flex items-center">
                    <Settings className="mr-2 h-5 w-5" />
                    Configuraciones
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Bell className="mr-2 h-4 w-4" />
                    Notificaciones
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Shield className="mr-2 h-4 w-4" />
                    Privacidad
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    Cambiar Email
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start text-red-600 hover:text-red-700">
                    <Shield className="mr-2 h-4 w-4" />
                    Cambiar Contraseña
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      </div>
    </AuthenticatedLayout>
  );
}
