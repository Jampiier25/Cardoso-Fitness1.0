import React, { useState } from "react";
import "./Fullbody.css";
import { useNavigate } from "react-router-dom";

// Datos de la rutina con imágenes
const fullBodyRoutine = {
  "Upper Body": {
    Amateur: [
      { name: "Push-ups", img: "/src/assets/pushup1.webp", reps: "10 reps x 2 sets" },
      { name: "Dumbbell Shoulder Press", img: "/src/assets/shoulderpress.webp", reps: "8 reps x 2 sets" },
      { name: "Bicep Curls", img: "/src/assets/bicepcurlsexample1.jpg", reps: "10 reps x 2 sets" }
    ],
    Medio: [
      { name: "Push-ups", img: "/src/assets/pushup1.webp", reps: "15 reps x 3 sets" },
      { name: "Dumbbell Shoulder Press", img: "/src/assets/shoulderpress.webp", reps: "12 reps x 3 sets" },
      { name: "Bicep Curls", img: "/src/assets/bicepcurlsexample1.jpg", reps: "12 reps x 3 sets" },
      { name: "Pull-ups asistidas", img: "/src/assets/pullups.webp", reps: "5 reps x 3 sets" }
    ],
    Avanzado: [
      { name: "Push-ups con aplauso", img: "/src/assets/pushupclap.webp", reps: "15 reps x 4 sets" },
      { name: "Dumbbell Shoulder Press", img: "/src/assets/shoulderpress.webp", reps: "15 reps x 4 sets" },
      { name: "Bicep Curls", img: "/src/assets/bicepcurlsexample2.jpg", reps: "15 reps x 4 sets" },
      { name: "Pull-ups", img: "/src/assets/pullups.webp", reps: "10 reps x 4 sets" },
      { name: "Dips de triceps", img: "/src/assets/dips2.webp", reps: "10 reps x 3 sets" }
    ]
  },
  "Lower Body": {
    Amateur: [
      { name: "Bodyweight Squats", img: "/src/assets/squatexample1.webp", reps: "15 reps x 2 sets" },
      { name: "Glute Bridges", img: "/src/assets/Glutebridges.webp", reps: "12 reps x 2 sets" },
      { name: "Lunges", img: "/src/assets/lunges.webp", reps: "8 reps x 2 sets por pierna" }
    ],
    Medio: [
      { name: "Squats con peso", img: "/src/assets/squatexample1.webp", reps: "12 reps x 3 sets" },
      { name: "Glute Bridges con una pierna", img: "/src/assets/Glutebridges.webp", reps: "10 reps x 3 sets" },
      { name: "Lunges caminando", img: "/src/assets/lunges.webp", reps: "10 reps x 3 sets por pierna" },
      { name: "Calf Raises", img: "/src/assets/calfraise.webp", reps: "15 reps x 3 sets" }
    ],
    Avanzado: [
      { name: "Squats con barra o mancuernas", img: "/src/assets/squatexample1.webp", reps: "15 reps x 4 sets" },
      { name: "Deadlifts", img: "/src/assets/deadliftexample1.webp", reps: "10 reps x 4 sets" },
      { name: "Lunges con salto", img: "/src/assets/lunges.webp", reps: "12 reps x 3 sets por pierna" },
      { name: "Calf Raises con peso", img: "/src/assets/calfraise.webp", reps: "20 reps x 3 sets" },
      { name: "Pistol Squats asistidas", img: "/src/assets/pistol.webp", reps: "8 reps x 3 sets por pierna" }
    ]
  }
};

const niveles = ["Amateur", "Medio", "Avanzado"];

function FullBody() {
  const [nivelSeleccionado, setNivelSeleccionado] = useState(null);
  const navigate = useNavigate(); // Hook para navegar al home

  return (
    <div className="fb-section">
       {/* Botón para ir al home */}
              <button  onClick={() => navigate("/")}>
                 Volver al Inicio
              </button>
              
      <div className="fb-container">
        
        <h2 className="fb-title">Rutina Full Body</h2>
        {!nivelSeleccionado && <p className="fb-subtitle">Elige tu nivel para ver la rutina:</p>}

        {/* Cards de niveles */}
        {!nivelSeleccionado && (
          <div className="fb-nivel-cards">
            {niveles.map((nivel) => (
              <div
                key={nivel}
                className="fb-nivel-card"
                onClick={() => setNivelSeleccionado(nivel)}
              >
                <h3>{nivel}</h3>
              </div>
            ))}
          </div>
        )}

        {/* Rutina desplegada */}
        {nivelSeleccionado && (
          <div className="fb-rutina-desplegada">
            <div className="fb-volver-btn">
              <button onClick={() => setNivelSeleccionado(null)}>← Volver a elegir nivel</button>
            </div>

            {Object.keys(fullBodyRoutine).map((seccion) => (
              <div key={seccion} className="fb-seccion-rutina">
                <h3>{seccion}</h3>
                <div className="fb-ejercicios-cards">
                  {fullBodyRoutine[seccion][nivelSeleccionado].map((ejercicio, idx) => (
                    <div key={idx} className="fb-ejercicio-card">
                      <img src={ejercicio.img} alt={ejercicio.name} />
                      <h4>{ejercicio.name}</h4>
                      <p>{ejercicio.reps}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
        )}
      </div>
    </div>
  
);
}

export default FullBody;