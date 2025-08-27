import { useState, useEffect } from "react";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function SobreNosotros() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <PlaceholderPage
        title="Sobre Nosotros"
        description="Conoce la historia detrás de NutriKids, nuestro equipo de nutricionistas y chefs, y nuestra misión de revolucionar la alimentación infantil en el Perú."
      />
    </div>
  );
}
