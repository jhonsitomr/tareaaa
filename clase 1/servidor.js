const http = require('http');

// Variables para mantener estado
let contador = 0;
let fibonacciAnterior = 0;
let fibonacciActual = 1;

// Función para generar número aleatorio
function generarAleatorio() {
    return Math.floor(Math.random() * 1000) + 1;
}

// Función para obtener siguiente número de Fibonacci
function siguienteFibonacci() {
    const resultado = fibonacciAnterior;
    const siguiente = fibonacciAnterior + fibonacciActual;
    fibonacciAnterior = fibonacciActual;
    fibonacciActual = siguiente;
    return resultado;
}

// Crear el servidor
const server = http.createServer((req, res) => {
    const { method, url } = req;
    
    // Configurar headers para respuesta JSON
    res.setHeader('Content-Type', 'application/json');
    
    let respuesta;
    
    // Manejar diferentes métodos HTTP
    switch (method) {
        case 'GET':
            respuesta = {
                metodo: 'GET',
                mensaje: 'Esta es una respuesta GET',
                numero_aleatorio: generarAleatorio(),
                contador_solicitudes: ++contador
            };
            break;
            
        case 'POST':
            respuesta = {
                metodo: 'POST',
                mensaje: 'Recibido un POST',
                fibonacci_actual: siguienteFibonacci(),
                timestamp: new Date().toISOString()
            };
            break;
            
        case 'PUT':
            respuesta = {
                metodo: 'PUT',
                mensaje: 'Recurso actualizado con PUT',
                numero_aleatorio: generarAleatorio(),
                estado: 'actualizado'
            };
            break;
            
        case 'DELETE':
            respuesta = {
                metodo: 'DELETE',
                mensaje: 'Recurso eliminado',
                confirmacion_id: Math.random().toString(36).substr(2, 9)
            };
            break;
            
        default:
            respuesta = {
                error: 'Método no soportado',
                metodos_soportados: ['GET', 'POST', 'PUT', 'DELETE']
            };
            res.statusCode = 405;
    }
    
    // Enviar respuesta
    res.end(JSON.stringify(respuesta, null, 2));
});

// Configurar puerto
const PORT = 3000;

// Iniciar servidor
server.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log('📝 Prueba con:');
    console.log('   GET:    curl http://localhost:3000');
    console.log('   POST:   curl -X POST http://localhost:3000');
    console.log('   PUT:    curl -X PUT http://localhost:3000');
    console.log('   DELETE: curl -X DELETE http://localhost:3000');
});