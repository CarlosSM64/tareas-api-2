import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());


app.get("/tareas", async (req, res) => {
  const tareas = await prisma.tarea.findMany();
  res.json(tareas);
});


app.get("/tareas/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = await prisma.tarea.findUnique({ where: { id } });

  if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });

  res.json(tarea);
});


app.post("/tareas", async (req, res) => {
  const { titulo, completada } = req.body;

  await prisma.tarea.create({
    data: { titulo, completada: completada ?? false },
  });

  const tareas = await prisma.tarea.findMany();
  res.json(tareas);
});


app.put("/tareas/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo, completada } = req.body;

  try {
    const tarea = await prisma.tarea.update({
      where: { id },
      data: { titulo, completada },
    });
    res.json(tarea);
  } catch (error) {
    res.status(404).json({ error: "Tarea no encontrada" });
  }
});


app.delete("/tareas/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.tarea.delete({ where: { id } });
    res.json({ message: "Tarea eliminada correctamente" });
  } catch (error) {
    res.status(404).json({ error: "Tarea no encontrada" });
  }
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000 , Corriendo este en mi PC :)");
});