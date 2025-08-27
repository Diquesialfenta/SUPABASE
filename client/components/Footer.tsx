import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-nutrikids-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4 group cursor-pointer">
              <div className="bg-nutrikids-orange-500 p-2 rounded-xl group-hover:bg-nutrikids-orange-400 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                <Heart className="h-6 w-6 text-white group-hover:animate-icon-pulse" />
              </div>
              <span className="text-2xl font-display font-bold group-hover:text-nutrikids-green-100 transition-colors duration-300">NutriKids</span>
            </div>
            <p className="text-nutrikids-green-100 mb-4 max-w-md hover:text-white transition-colors duration-300">
              Ofrecemos loncheras nutritivas y personalizadas para tus hijos, 
              ahorrando tiempo a los padres trabajadores y cuidando la salud de los pequeños.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300 group cursor-pointer">
                <Phone className="h-4 w-4 group-hover:animate-icon-pulse" />
                <span className="text-sm group-hover:text-white transition-colors duration-300">+51 999 888 777</span>
              </div>
              <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300 group cursor-pointer">
                <Mail className="h-4 w-4 group-hover:animate-icon-pulse" />
                <span className="text-sm group-hover:text-white transition-colors duration-300">hola@nutrikids.pe</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold mb-4 hover:text-nutrikids-green-100 transition-colors duration-300 cursor-default">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/como-funciona" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  ¿Cómo funciona?
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  Menú
                </Link>
              </li>
              <li>
                <Link to="/sobre-nosotros" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  Sobre Nosotros
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-semibold mb-4 hover:text-nutrikids-green-100 transition-colors duration-300 cursor-default">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacidad" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link to="/terminos" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  Términos de Servicio
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-nutrikids-green-100 hover:text-white transition-all duration-300 hover:scale-105 hover:translate-x-1 inline-block">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-nutrikids-green-700 mt-8 pt-8 text-center">
          <p className="text-nutrikids-green-100 hover:text-white transition-colors duration-300 cursor-default">
            © 2024 NutriKids. Todos los derechos reservados. 
            <span className="ml-2 inline-block hover:animate-icon-pulse">Hecho con ❤️ para familias peruanas.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
