import Conversor from "@/components/Conversor";
import { fechaActualizacion } from "@/lib/actualizado";

export default async function Home() {
  return (
    <main className="contenedor">
      <header>
        <h1>Conversor de unidades</h1>
        <p>Longitud, peso, temperatura y volumen.</p>
      </header>
      <Conversor />
      <footer>Actualizado: {await fechaActualizacion()}</footer>
    </main>
  );
}
