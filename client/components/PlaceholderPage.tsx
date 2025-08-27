import { Button } from "@/components/ui/button";
import { Construction, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`min-h-screen bg-white flex flex-col transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Header />

      <main className="flex-1 flex items-center justify-center py-20">
        <div className={`text-center max-w-md mx-auto px-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className={`bg-nutrikids-orange-100 p-6 rounded-full w-fit mx-auto mb-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <Construction className="h-12 w-12 text-nutrikids-orange-600 hover:animate-icon-pulse" />
          </div>
          
          <h1 className={`text-3xl font-display font-bold text-nutrikids-green-800 mb-4 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {title}
          </h1>

          <p className={`text-gray-600 mb-8 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {description}
          </p>

          <div className={`bg-nutrikids-green-50 p-6 rounded-xl border border-nutrikids-green-200 mb-8 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-sm text-nutrikids-green-700 mb-4">
              Esta página está en desarrollo. Mientras tanto, puedes:
            </p>
            <ul className="text-sm text-nutrikids-green-600 space-y-2">
              <li>• Explorar nuestro plan de suscripción</li>
              <li>• Registrarte para recibir actualizaciones</li>
              <li>• Contactarnos para más información</li>
            </ul>
          </div>

          <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al Inicio
              </Link>
            </Button>
            <Button variant="outline" className="border-nutrikids-orange-300 text-nutrikids-orange-700" asChild>
              <Link to="/registro">
                Registrarse Ahora
              </Link>
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
