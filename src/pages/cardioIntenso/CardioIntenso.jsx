import React, { useState } from "react";
import "./CardioIntenso.css";
import { useNavigate } from "react-router-dom";


const opcionesCardio = [
  {
    id: 1,
    titulo: "HIIT Clásico",
    objetivo: "Quemar grasa rápidamente y mejorar la resistencia cardiovascular.",
    principiante: {
      nivel: "Principiante",
      tiempo: "20s ejercicio / 40s descanso – 6 a 8 rondas",
      ejercicios: [
        "Jumping Jacks",
        "Mountain Climbers",
        "Sentadillas rápidas",
        "Rodillas al pecho",
      ],
      duracion: "8-10 minutos",
    },
    medio: {
      nivel: "Nivel Medio",
      tiempo: "30s ejercicio / 30s descanso – 10 a 12 rondas",
      ejercicios: [
        "Burpees",
        "Mountain Climbers",
        "Saltos de sentadilla",
        "Skipping rápido",
      ],
      duracion: "12-15 minutos",
    },
    experto: {
      nivel: "Experto",
      tiempo: "40s ejercicio / 20s descanso – 15 a 20 rondas",
      ejercicios: [
        "Burpees con salto",
        "Sprint en sitio",
        "Saltos explosivos",
        "High Knees",
      ],
      duracion: "18-20 minutos",
    },
  },
  {
    id: 2,
    titulo: "Cardio en Circuito",
    objetivo: "Mejorar la resistencia y aumentar la quema de grasa.",
    principiante: {
      nivel: "Principiante",
      tiempo: "3 rondas / 30s por ejercicio",
      ejercicios: [
        "Jumping Jacks",
        "Sentadillas",
        "Rodillas altas",
        "Caminar rápido",
      ],
      duracion: "10-12 minutos",
    },
    medio: {
      nivel: "Nivel Medio",
      tiempo: "4 rondas / 40s por ejercicio",
      ejercicios: [
        "Burpees",
        "Mountain Climbers",
        "Saltos laterales",
        "Jumping Jacks",
      ],
      duracion: "15-18 minutos",
    },
    experto: {
      nivel: "Experto",
      tiempo: "5-6 rondas / 45s por ejercicio",
      ejercicios: [
        "Burpees explosivos",
        "Sprint en sitio",
        "Saltos de sentadilla",
        "Mountain Climbers rápidos",
      ],
      duracion: "20-25 minutos",
    },
  },
  {
    id: 3,
    titulo: "Cardio por Tiempo",
    objetivo: "Mantener intensidad alta para maximizar la quema de grasa.",
    principiante: {
      nivel: "Principiante",
      tiempo: "1 min ritmo suave + 30s intensidad",
      ejercicios: ["Trote", "Saltos suaves", "Rodillas altas"],
      duracion: "15 minutos",
    },
    medio: {
      nivel: "Nivel Medio",
      tiempo: "1 min ritmo medio + 45s intensidad",
      ejercicios: ["Sprint en sitio", "Burpees", "Saltos"],
      duracion: "20 minutos",
    },
    experto: {
      nivel: "Experto",
      tiempo: "1 min medio + 1 min intensidad máxima",
      ejercicios: [
        "Sprint",
        "Burpees",
        "Jumping Lunges",
        "Mountain Climbers",
      ],
      duracion: "25 minutos",
    },
  },
];
export default function CardioIntenso() {
  const [seleccion, setSeleccion] = useState(null);
  const navigate = useNavigate(); // Hook para navegar al home

  return (
    <div className="cardio-intenso">

       {/* Botón para ir al home */}
              <button  onClick={() => navigate("/")}>
                 Volver al Inicio
              </button>

      <h2>Cardio Intenso</h2>
      <p>
        Elige una opción de entrenamiento enfocada en pérdida de grasa y mejora
        de la resistencia física.
      </p>

      <div className="opciones-container">
        {opcionesCardio.map((opcion) => (
          <div
            key={opcion.id}
            onClick={() => setSeleccion(opcion)}
            className="opcion-card"
          >
            <h3>{opcion.titulo}</h3>
            <p>{opcion.objetivo}</p>
          </div>
        ))}
      </div>

      {seleccion && (
        <div className="niveles-container">
          <h2>{seleccion.titulo}</h2>

          {[seleccion.principiante, seleccion.medio, seleccion.experto].map(
            (nivel, index) => (
              <div key={index} className="nivel-card">
                <h3>{nivel.nivel}</h3>
                <p><strong>Intervalos:</strong> {nivel.tiempo}</p>
                <p><strong>Duración:</strong> {nivel.duracion}</p>

                <strong>Ejercicios:</strong>
                <ul>
                  {nivel.ejercicios.map((ej, i) => (
                    <li key={i}>{ej}</li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}