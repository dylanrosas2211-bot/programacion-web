function Notas() {
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    async function crearNotaDeBienvenida() {
      await fetch("<http://localhost:3000/notas>", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto: "¡Bienvenido!" }),
      });
    }
    crearNotaDeBienvenida();
  }, []);

  async function agregar(texto) {
    const respuesta = await fetch("<http://localhost:3000/notas>", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: { texto: texto },
    });
    const nueva = await respuesta.json();
    notas.push(nueva);
    setNotas(notas);
  }

  async function borrar(id) {
    const respuesta = await fetch("<http://localhost:3000/notas/>" + id, {
      method: "DELETE",
    });
    const datos = await respuesta.json();
    setNotas(notas.filter((n) => n.id !== id));
  }

  // ... el JSX no tiene errores
}


//no usamos agregar ni borrar , no retorna
// en la funcion borrar, "datos" no esta registrado
// los links estan mal, tiene boquillas < > que no deben ir ahi
// el + id esta mal, la forma correcta seria asi ${id}
//el body esta mal planteado porque hay que pasar de objeto JSON
//
