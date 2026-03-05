import React from "react";
import RoutineCard from "../components/HomeCard/HomeCard";
import Diet from "./Diet/Diet";
import HomeCard from "../components/HomeCard/HomeCard";

function Home() {
  return (
    <section id="home" style={{ padding: "2rem" }}>
      <h1 className="welcome">Bienvenido a Cardoso Fitness </h1>
      <h2>Encuentra rutinas y consejos de alimentación para ponerte en forma.</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <HomeCard
          title="Full Body"
          description="Ejercicios para todo el cuerpo."
          route="/fullbody"
        />
        <HomeCard
          title="Cardio Intenso"
          description="Entrenamiento para quemar grasa."
          route="/cardiointenso"
        />
        <HomeCard
          title="Come Bien"
          description="Alimentate con conciencia"
          route="/Diet"
        />
        <HomeCard
          title="Lectura"
          description="Entrena tu Mente"
          route="/Books"
        />
      </div>
    </section>
  );
}

export default Home;