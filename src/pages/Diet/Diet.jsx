import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Diet.css";
import DietCardProtein from "./DietCardProtein";
import DietCardBurningFat from "./DietCardBurningFat";

function Diet() {
  const { planId } = useParams(); // leemos el parámetro de la URL
  const navigate = useNavigate();

  const plans = [
    {
      id: "MuscleGain",
      title: "Ganar Masa Muscular 💪",
      description: "Rutina de alimentación de 7 días para aumentar masa muscular.",
      component: <DietCardProtein />
    },
    {
      id: "FatBurning",
      title: "Quemar Grasa 🔥",
      description: "Plan de 7 días enfocado en reducir grasa corporal y mantener energía.",
      component: <DietCardBurningFat />
    }
  ];

  const selectedPlan = plans.find(plan => plan.id === planId);

  return (
    <section id="diet" className="diet-section">

       {/* Botón para ir al home */}
              <button  onClick={() => navigate("/")}>
                 Volver al Inicio
              </button>
            
      <h2>Dieta y Nutrición 🍎</h2>
      <p>Elige tu plan de alimentación para complementar tus rutinas:</p>

      {/* Mostrar cards si no hay plan seleccionado */}
      {!selectedPlan && (
        <div className="diet-cards">
          {plans.map(plan => (
            <div
              key={plan.id}
              className="card diet-card"
              onClick={() => navigate(`/Diet/${plan.id}`)}
            >
              <h3>{plan.title}</h3>
              <p>{plan.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Mostrar plan seleccionado */}
      {selectedPlan && (
        <div className="selected-plan-container">
          {/* Botón para volver */}
          <button
            className="back-button"
            onClick={() => navigate("/Diet")}
            style={{ marginBottom: "1.5rem", cursor: "pointer" }}
          >
            ← Volver a la selección
          </button>

          {/* Componente del plan */}
          {selectedPlan.component}
        </div>
      )}
    </section>
  );
}

export default Diet;