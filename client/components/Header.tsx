import { Button } from "@/components/ui/button";
import { Heart, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Smooth scroll function for home page sections
  const scrollToSection = (sectionId: string) => {
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    } else {
      // If not on home page, navigate to home with hash
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-nutrikids-green-100 sticky top-0 z-50 transition-all duration-300 hover:shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group transition-all duration-300 hover:scale-[1.02]">
            <div className="bg-nutrikids-green-500 p-2 rounded-xl group-hover:bg-nutrikids-green-600 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
              <Heart className="h-6 w-6 text-white group-hover:animate-icon-pulse" />
            </div>
            <span className="text-2xl font-display font-bold text-nutrikids-green-700 group-hover:text-nutrikids-green-600 transition-colors duration-300">
              NutriKids
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {isHomePage ? (
              <>
                <button 
                  onClick={() => scrollToSection('inicio')}
                  className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
                >
                  <span>Inicio</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
                </button>
                <button 
                  onClick={() => scrollToSection('como-funciona')}
                  className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
                >
                  <span>¿Cómo funciona?</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
                </button>
                <button 
                  onClick={() => scrollToSection('sobre-nosotros')}
                  className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
                >
                  <span>Sobre Nosotros</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/" 
                  className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
                >
                  <span>Inicio</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
                </Link>
                <button 
                  onClick={() => scrollToSection('como-funciona')}
                  className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
                >
                  <span>¿Cómo funciona?</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
                </button>
                <button 
                  onClick={() => scrollToSection('sobre-nosotros')}
                  className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
                >
                  <span>Sobre Nosotros</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
                </button>
              </>
            )}
            <Link 
              to="/menu" 
              className="text-gray-700 hover:text-nutrikids-green-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              <span>Menú</span>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-nutrikids-green-500 group-hover:w-full transition-all duration-300"></div>
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild className="hover:bg-nutrikids-green-50 hover:text-nutrikids-green-700 transition-all duration-300 hover:scale-105 group">
              <Link to="/login">
                <User className="h-4 w-4 mr-2 group-hover:animate-icon-pulse" />
                Iniciar Sesión
              </Link>
            </Button>
            <Button className="bg-nutrikids-orange-500 hover:bg-nutrikids-orange-600 text-white hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group relative overflow-hidden" asChild>
              <Link to="/registro">
                <span className="relative z-10">Comenzar Ahora</span>
                <div className="absolute inset-0 bg-gradient-to-r from-nutrikids-orange-600 to-nutrikids-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
