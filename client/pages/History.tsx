import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  History,
  Calendar,
  Clock,
  ArrowLeft,
  Filter,
  Download,
  Search,
  User,
  Settings,
  CreditCard,
  Package,
  Bell
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";

export default function ActivityHistory() {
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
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
                    Historial de Actividad
                  </h1>
                  <p className="text-gray-600">
                    Registro completo de todas las actividades en tu cuenta
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filtros
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Exportar
                </Button>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <Card className={`mb-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Buscar en el historial..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nutrikids-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nutrikids-green-500">
                    <option>Todas las actividades</option>
                    <option>Pedidos</option>
                    <option>Pagos</option>
                    <option>Perfil</option>
                    <option>Configuraciones</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nutrikids-green-500">
                    <option>Última semana</option>
                    <option>Último mes</option>
                    <option>Últimos 3 meses</option>
                    <option>Todo</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <div className="space-y-4">
            {/* Empty State - will be populated with Supabase data */}
            <Card className={`border-nutrikids-orange-200 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <CardContent className="p-12 text-center">
                <div className="bg-nutrikids-orange-100 p-6 rounded-full w-fit mx-auto mb-6">
                  <History className="h-12 w-12 text-nutrikids-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-nutrikids-orange-800 mb-4">
                  No hay actividad registrada
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Tu historial de actividades aparecerá aquí. Incluye pedidos, 
                  cambios de perfil, configuraciones y más.
                </p>
                <Button className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white" asChild>
                  <Link to="/dashboard">
                    Volver al Dashboard
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Example activity structure (commented out, no data) */}
            {/* 
            <Card className="border-nutrikids-green-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-nutrikids-green-100 p-2 rounded-lg">
                    <Package className="h-5 w-5 text-nutrikids-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-nutrikids-green-800">Nuevo pedido realizado</h3>
                      <span className="text-sm text-gray-500">Hace 2 horas</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Pedido #ORD001 - 5 loncheras para la semana del 15 al 19 de enero
                    </p>
                    <Badge variant="outline" className="text-xs">Pedido</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            */}
          </div>

          {/* Activity Summary */}
          <div className={`mt-8 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Card className="border-nutrikids-green-200">
              <CardHeader>
                <CardTitle className="text-lg text-nutrikids-green-800">
                  Resumen de Actividad
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-nutrikids-green-100 p-3 rounded-lg w-fit mx-auto mb-3">
                      <Package className="h-6 w-6 text-nutrikids-green-600" />
                    </div>
                    <div className="text-xl font-bold text-nutrikids-green-800">-</div>
                    <p className="text-sm text-gray-600">Pedidos Realizados</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-nutrikids-orange-100 p-3 rounded-lg w-fit mx-auto mb-3">
                      <CreditCard className="h-6 w-6 text-nutrikids-orange-600" />
                    </div>
                    <div className="text-xl font-bold text-nutrikids-orange-800">-</div>
                    <p className="text-sm text-gray-600">Pagos Procesados</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-nutrikids-yellow-100 p-3 rounded-lg w-fit mx-auto mb-3">
                      <User className="h-6 w-6 text-nutrikids-yellow-600" />
                    </div>
                    <div className="text-xl font-bold text-nutrikids-yellow-800">-</div>
                    <p className="text-sm text-gray-600">Actualizaciones de Perfil</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-nutrikids-green-100 p-3 rounded-lg w-fit mx-auto mb-3">
                      <Settings className="h-6 w-6 text-nutrikids-green-600" />
                    </div>
                    <div className="text-xl font-bold text-nutrikids-green-800">-</div>
                    <p className="text-sm text-gray-600">Cambios de Configuración</p>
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
