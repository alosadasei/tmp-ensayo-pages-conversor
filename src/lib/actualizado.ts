export async function fechaActualizacion() {
  "use cache";
  return new Date().toLocaleDateString("es-ES");
}
