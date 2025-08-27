import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar,
  Clock,
  Heart,
  Package,
  Settings,
  User,
  History,
  CreditCard,
  Bell,
  Download,
  Plus,
  ChevronRight,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";

export default function Dashboard() {
  const [isLoaded, setIsLoaded] = useState(false);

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="bg-gradient-to-r from-nutrikids-green-600 to-nutrikids-green-700 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-display font-bold mb-2">
                    ¡Bienvenido de vuelta!
                  </h1>
                  <p className="text-nutrikids-green-100">
                    Gestiona las loncheras de tu familia desde tu panel de control
                  </p>
                </div>
                <div className="hidden md:flex items-center space-x-4">
                  <div className="bg-white bg-opacity-20 p-4 rounded-xl">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              
              {/* Quick Stats */}
              <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <Card className="border-nutrikids-green-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Loncheras este mes</p>
                        <p className="text-2xl font-bold text-nutrikids-green-800">-</p>
                      </div>
                      <div className="bg-nutrikids-green-100 p-3 rounded-full">
                        <Package className="h-6 w-6 text-nutrikids-green-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-nutrikids-orange-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Próxima entrega</p>
                        <p className="text-2xl font-bold text-nutrikids-orange-800">-</p>
                      </div>
                      <div className="bg-nutrikids-orange-100 p-3 rounded-full">
                        <Clock className="h-6 w-6 text-nutrikids-orange-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-nutrikids-yellow-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Calificación promedio</p>
                        <p className="text-2xl font-bold text-nutrikids-yellow-800">-</p>
                      </div>
                      <div className="bg-nutrikids-yellow-100 p-3 rounded-full">
                        <Star className="h-6 w-6 text-nutrikids-yellow-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Orders Section */}
              <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-xl text-nutrikids-green-800 flex items-center">
                    <Package className="mr-3 h-5 w-5" />
                    Pedidos Recientes
                  </CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/dashboard/pedidos">
                      Ver todos
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Empty state - will be populated with Supabase data */}
                    <div className="text-center py-8 text-gray-500">
                      <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No hay pedidos aún</p>
                      <p className="text-sm">Tus pedidos aparecerán aquí una vez que realices tu primera orden</p>
                      <Button className="mt-4 bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600">
                        <Plus className="mr-2 h-4 w-4" />
                        Realizar Pedido
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* History Section */}
              <Card className={`border-nutrikids-orange-200 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-xl text-nutrikids-orange-800 flex items-center">
                    <History className="mr-3 h-5 w-5" />
                    Historial de Actividad
                  </CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/dashboard/historial">
                      Ver completo
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Empty state - will be populated with Supabase data */}
                    <div className="text-center py-8 text-gray-500">
                      <History className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">No hay actividad registrada</p>
                      <p className="text-sm">Tu historial de actividades aparecerá aquí</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Membership Card */}
              <Card className={`border-nutrikids-green-200 bg-gradient-to-br from-nutrikids-green-50 to-nutrikids-orange-50 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-lg text-nutrikids-green-800 flex items-center">
                    <CreditCard className="mr-2 h-5 w-5" />
                    Mi Membresía
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Badge className="bg-nutrikids-orange-500 text-white mb-3">
                      PLAN ACTIVO
                    </Badge>
                    <div className="text-2xl font-bold text-nutrikids-green-800 mb-1">
                      S/ 200/mes
                    </div>
                    <p className="text-sm text-gray-600">
                      Plan Mensual
                    </p>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Próximo cobro:</span>
                      <span className="font-medium">-</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estado:</span>
                      <Badge variant="outline" className="border-nutrikids-green-500 text-nutrikids-green-700">
                        Activa
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Loncheras restantes:</span>
                      <span className="font-medium">-</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-nutrikids-green-200">
                    <Button variant="outline" size="sm" className="w-full">
                      <Settings className="mr-2 h-4 w-4" />
                      Gestionar Plan
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className={`border-nutrikids-orange-200 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardHeader>
                  <CardTitle className="text-lg text-nutrikids-orange-800">
                    Acciones Rápidas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/dashboard/perfil">
                      <User className="mr-2 h-4 w-4" />
                      Mi Perfil
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Calendar className="mr-2 h-4 w-4" />
                    Programar Loncheras
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Bell className="mr-2 h-4 w-4" />
                    Notificaciones
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar Facturas
                  </Button>
                </CardContent>
              </Card>

              {/* Support Card */}
              <Card className={`border-nutrikids-yellow-200 bg-nutrikids-yellow-50 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <CardContent className="p-6 text-center">
                  <div className="bg-nutrikids-yellow-500 p-3 rounded-full w-fit mx-auto mb-4">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-nutrikids-yellow-800 mb-2">
                    ¿Necesitas ayuda?
                  </h3>
                  <p className="text-sm text-nutrikids-yellow-700 mb-4">
                    Nuestro equipo está aquí para apoyarte
                  </p>
                  <Button size="sm" className="bg-nutrikids-yellow-600 hover:bg-nutrikids-yellow-700 text-white">
                    Contactar Soporte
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
