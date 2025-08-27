import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Settings,
  Bell,
  Shield,
  CreditCard,
  Mail,
  Smartphone,
  Lock,
  ArrowLeft,
  Save,
  Trash2,
  Eye,
  EyeOff
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";

export default function SettingsPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al Dashboard
                  </Link>
                </Button>
                <div>
                  <h1 className="text-3xl font-display font-bold text-nutrikids-green-800">
                    Configuración
                  </h1>
                  <p className="text-gray-600">
                    Gestiona las preferencias de tu cuenta y notificaciones
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              
              {/* Notifications Settings */}
              <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-green-800 flex items-center">
                    <Bell className="mr-3 h-5 w-5" />
                    Notificaciones
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base font-medium">Recordatorios de entrega</Label>
                        <p className="text-sm text-gray-600">Recibe notificaciones antes de cada entrega</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base font-medium">Ofertas y promociones</Label>
                        <p className="text-sm text-gray-600">Mantente al día con nuestras ofertas especiales</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base font-medium">Notificaciones de pago</Label>
                        <p className="text-sm text-gray-600">Avisos sobre pagos procesados y próximos cobros</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base font-medium">Actualizaciones del menú</Label>
                        <p className="text-sm text-gray-600">Nuevas opciones disponibles en el menú</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Security Settings */}
              <Card className={`border-nutrikids-orange-200 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-orange-800 flex items-center">
                    <Shield className="mr-3 h-5 w-5" />
                    Seguridad
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="current-password">Contraseña Actual</Label>
                      <div className="relative">
                        <Input 
                          id="current-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Ingresa tu contraseña actual"
                          className="pr-10 border-nutrikids-orange-200 focus:border-nutrikids-orange-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-nutrikids-orange-500"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="new-password">Nueva Contraseña</Label>
                      <Input 
                        id="new-password"
                        type="password"
                        placeholder="Ingresa tu nueva contraseña"
                        className="border-nutrikids-orange-200 focus:border-nutrikids-orange-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password">Confirmar Nueva Contraseña</Label>
                      <Input 
                        id="confirm-password"
                        type="password"
                        placeholder="Confirma tu nueva contraseña"
                        className="border-nutrikids-orange-200 focus:border-nutrikids-orange-400"
                      />
                    </div>
                    <Button className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white">
                      <Lock className="mr-2 h-4 w-4" />
                      Cambiar Contraseña
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Account Settings */}
              <Card className={`border-nutrikids-yellow-200 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-yellow-800 flex items-center">
                    <Settings className="mr-3 h-5 w-5" />
                    Cuenta
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Correo Electrónico</Label>
                      <div className="flex space-x-2">
                        <Input 
                          id="email"
                          type="email"
                          placeholder="tu@email.com"
                          className="border-nutrikids-yellow-200 focus:border-nutrikids-yellow-400"
                        />
                        <Button variant="outline" size="sm">
                          <Mail className="mr-2 h-4 w-4" />
                          Verificar
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Número de Teléfono</Label>
                      <div className="flex space-x-2">
                        <Input 
                          id="phone"
                          placeholder="+51 999 888 777"
                          className="border-nutrikids-yellow-200 focus:border-nutrikids-yellow-400"
                        />
                        <Button variant="outline" size="sm">
                          <Smartphone className="mr-2 h-4 w-4" />
                          Verificar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Methods */}
              <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-nutrikids-green-800 flex items-center">
                    <CreditCard className="mr-3 h-5 w-5" />
                    Métodos de Pago
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center py-8">
                    <CreditCard className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium text-gray-500">No hay métodos de pago configurados</p>
                    <p className="text-sm text-gray-400 mb-4">Agrega una tarjeta para facilitar tus pagos</p>
                    <Button className="bg-nutrikids-green-500 hover:bg-nutrikids-green-600 text-white">
                      Agregar Método de Pago
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Danger Zone */}
              <Card className={`border-red-200 bg-red-50 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-xl text-red-800 flex items-center">
                    <Trash2 className="mr-3 h-5 w-5" />
                    Zona Peligrosa
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium text-red-800 mb-2">Cancelar Suscripción</h3>
                      <p className="text-sm text-red-600 mb-4">
                        Tu suscripción se cancelará al final del período actual de facturación. 
                        No podrás acceder a las loncheras después de esa fecha.
                      </p>
                      <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                        Cancelar Suscripción
                      </Button>
                    </div>
                    <div className="border-t border-red-200 pt-4">
                      <h3 className="font-medium text-red-800 mb-2">Eliminar Cuenta</h3>
                      <p className="text-sm text-red-600 mb-4">
                        Esta acción es permanente y no se puede deshacer. Se eliminarán todos tus datos.
                      </p>
                      <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar Cuenta
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </AuthenticatedLayout>
  );
}
