import { useState, useEffect } from "react";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Menu() {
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
        title="Selección de Menú"
        description="Aquí podrás personalizar completamente las loncheras de tu hijo, eligiendo entre nuestras opciones de platos principales, acompañamientos, frutas y bebidas."
      />
    </div>
  );
}
