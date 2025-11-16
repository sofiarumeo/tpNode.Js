import express, { Request, Response } from 'express'; 
const app = express(); 
const port = 3000; 
// Middleware para parsear JSON 
app.use(express.json()); 
// Datos en memoria 
let tareas: string[] = []; 
// Obtener todas las tareas 
app.get('/tareas', (req: Request, res: Response) => { 
res.json(tareas); 
}); 
// Agregar una nueva tarea 
app.post('/tareas', (req: Request, res: Response) => { 
const { tarea } = req.body; 
tareas.push(tarea); 
res.status(201).json({ mensaje: 'Tarea agregada' }); 
}); 
// Eliminar una tarea por índice 
app.delete('/tareas/:id', (req: Request, res: Response) => { 
const id = parseInt(req.params.id); 
if (id >= 0 && id < tareas.length) { 
tareas.splice(id, 1); 
res.json({ mensaje: 'Tarea eliminada' }); 
} else { 
res.status(404).json({ mensaje: 'Índice inválido' }); 
} 
}); 
// Iniciar servidor 
app.listen(port, () => { 
console.log(`Servidor corriendo en http://localhost:${port}`); 
}); 