import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package,
  Calendar,
  Clock,
  ArrowLeft,
  Filter,
  Download,
  Search,
  Eye
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";

export default function Orders() {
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
                    Mis Pedidos
                  </h1>
                  <p className="text-gray-600">
                    Historial completo de tus loncheras pedidas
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
                      placeholder="Buscar pedidos..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nutrikids-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nutrikids-green-500">
                    <option>Todos los estados</option>
                    <option>Entregado</option>
                    <option>En preparación</option>
                    <option>Cancelado</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nutrikids-green-500">
                    <option>Último mes</option>
                    <option>Últimos 3 meses</option>
                    <option>Último año</option>
                    <option>Todo</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders List */}
          <div className="space-y-4">
            {/* Empty State - will be populated with Supabase data */}
            <Card className={`border-nutrikids-green-200 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <CardContent className="p-12 text-center">
                <div className="bg-nutrikids-green-100 p-6 rounded-full w-fit mx-auto mb-6">
                  <Package className="h-12 w-12 text-nutrikids-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-nutrikids-green-800 mb-4">
                  No hay pedidos registrados
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Cuando realices tu primer pedido, aparecerá aquí con todos los detalles 
                  de las loncheras solicitadas.
                </p>
                <Button className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white" asChild>
                  <Link to="/dashboard">
                    Volver al Dashboard
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Example structure for when orders exist (commented out, no data) */}
            {/* 
            <Card className="border-nutrikids-green-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-nutrikids-green-100 p-3 rounded-lg">
                      <Package className="h-6 w-6 text-nutrikids-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-nutrikids-green-800">Pedido #ORD001</h3>
                      <p className="text-sm text-gray-600">5 loncheras</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-nutrikids-green-500 text-white mb-2">Entregado</Badge>
                    <p className="text-sm text-gray-600">Fecha</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalles
                  </Button>
                </div>
              </CardContent>
            </Card>
            */}
          </div>

          {/* Stats Summary */}
          <div className={`mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Card className="border-nutrikids-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-nutrikids-green-800 mb-2">-</div>
                <p className="text-sm text-gray-600">Total de Pedidos</p>
              </CardContent>
            </Card>
            <Card className="border-nutrikids-orange-200">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-nutrikids-orange-800 mb-2">-</div>
                <p className="text-sm text-gray-600">Loncheras Entregadas</p>
              </CardContent>
            </Card>
            <Card className="border-nutrikids-yellow-200">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-nutrikids-yellow-800 mb-2">S/ -</div>
                <p className="text-sm text-gray-600">Total Gastado</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      </div>
    </AuthenticatedLayout>
  );
}
