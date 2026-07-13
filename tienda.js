// Inventario
const productos = [ 
    { id: 1, nombre: "Café",     categoria: "bebidas",   precio: 12000, stock: 8 }, 
    { id: 2, nombre: "Arroz",    categoria: "granos",    precio: 4500,  stock: 3 }, 
    { id: 3, nombre: "Jabón",    categoria: "aseo",      precio: 3500,  stock: 25 }, 
    { id: 4, nombre: "Leche",    categoria: "bebidas",   precio: 4000,  stock: 2 }, 
    { id: 5, nombre: "Lentejas", categoria: "granos",    precio: 5000,  stock: 15 }, 
    { id: 6, nombre: "Shampoo",  categoria: "aseo",      precio: 9500,  stock: 1 }, 
    { id: 7, nombre: "Té",       categoria: "bebidas",   precio: 8000,  stock: 12 }, 
]; 

// Pedidos
const pedidos = [ 
    { id: 101, cliente: "Ana",   items: [{ productoId: 1, cantidad: 2 }, { productoId: 3, cantidad: 1 }] }, 
    { id: 102, cliente: "Luis",  items: [{ productoId: 2, cantidad: 5 }] }, 
    { id: 103, cliente: "Ana",   items: [{ productoId: 4, cantidad: 3 }, { productoId: 7, cantidad: 2 }] }, 
    { id: 104, cliente: "Marta", items: [{ productoId: 1, cantidad: 1 }] }, 
    { id: 105, cliente: "Luis",  items: [{ productoId: 5, cantidad: 4 }, { productoId: 6, cantidad: 1 }] }, 
]; 


// Misión 1
const catalogo = productos.map(({ nombre, precio }) => ({ nombre, precio })); 

console.log("Mision 1: Catálogo simple");
console.table("Catálogo disponible: ", catalogo);


// Misión 2

const stockBajo = productos.filter((p) => p.stock <= 5); 
const nombresBajos = stockBajo.map((p) => p.nombre); 
// O encadenado: 
// const nombresBajos = productos.filter(p => p.stock <= 5).map(p => p.nombre);
console.log("") 
console.log("Mision 2: Alerta de stock bajo");
console.log("Productos en stock", stockBajo);
console.log("Productos con stock bajo", nombresBajos);


// Misión 3
const valorInventario = productos.reduce( 
    (acc, { precio, stock }) => acc + precio * stock, 
    0 
);

console.log("")
console. log ("Mision 3: Valor total del inventario");
console.log("Valor total de la inversión en mercancía:", valorInventario);


// Misión 4
const pedidosConTotal = pedidos.map((pedido) => {
    const total = pedido.items.reduce((acc, item) => {
        const producto = productos.find((p) => p.id === item.productoId);
        return acc + producto.precio * item.cantidad;
    }, 0);
    return { id: pedido.id, cliente: pedido.cliente, total };
});

console.log("")
console.log("Mision 4: Facturacion de pedidos");
console.log(pedidosConTotal);


// Misión 5 
const facturaciónTotal = pedidosConTotal.reduce((acc, p) => acc + p.total, 0);
const numeroPedidos = pedidosConTotal.length;
const gastoPorCliente = pedidosConTotal.reduce((acc, p) => ({
    ...acc,
    [p.cliente]: (acc[p.cliente] || 0) + p.total,
}), {});

const mejorCliente = Object.entries(gastoPorCliente).reduce(
    (mejor, [cliente, gasto]) =>
        gasto > mejor.gasto ? { cliente, gasto } : mejor,
        { cliente: null, gasto: -Infinity }
)

const resumenDelMes = { facturaciónTotal, numeroPedidos, gastoPorCliente };

console.log("")
console.log("Mision 5: Resumen del mes");
console.log(resumenDelMes);
console.log(`Mejor cliente: ${mejorCliente.cliente} ($${mejorCliente.gasto})`);


// Misión 6
const traerClientes = async () => {
    const url = "";
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const usuarios = await res.json();
        return usuarios.map(({ name, email }) => ({ nombre: name, correo: email }));
    } catch (error) {
        console.error('Error al traer clientes:', error);
    }
}

console.log("")
console.log("Mision 6: Datos de clientes desde API");
traerClientes().then(clientes => {
    console.log(clientes);
});