const pedidos = [
  { id: 1, producto: "Teclado",  cantidad: 2, precioUnitario: 15000, pagado: true  },
  { id: 2, producto: "Mouse",    cantidad: 1, precioUnitario: 9000,  pagado: true  },
  { id: 3, producto: "Monitor",  cantidad: 1, precioUnitario: 120000,pagado: false },
  { id: 4, producto: "Auricular",cantidad: 3, precioUnitario: 12000, pagado: true  }
];
//MACHETE-arreglos(listas) / objetos (claves y valores(usar punto para acceder a los valores)) 
//map: Creá un array subtotales con el total de cada pedido (cantidad * precioUnitario).
//Resultado esperado: [30000, 9000, 120000, 36000]

const totalDePedidos = pedidos.map(function (producto){
    return producto.cantidad * producto.precioUnitario;
}
)
//MACHETE-acceder a una posicion de la lista pedidos[0]


//filter: Obtené un array pedidosPagados solo con los pedidos donde pagado sea true.
//Resultado esperado: 3 elementos (Teclado, Mouse, Auricular).




//find: Buscá el primer pedido cuyo producto sea "Monitor" e imprimí su precioUnitario.
//Resultado esperado: 120000




//some: Verificá si hay algún pedido con cantidad mayor o igual a 3.
//Resultado esperado: true




//every + forEach:
//Verificá si todos los pedidos tienen precioUnitario mayor a 5000 (true).
//Usá forEach para imprimir por consola: "Pedido #1: Teclado (x2)", "Pedido #2: Mouse (x1)", etc.