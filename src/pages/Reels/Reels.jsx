// src/reels.jsx
import React from "react";
import video1 from "/workspaces/Cardoso-Fitness1.0/src/assets/videos/SaveClip.App_AQP6DFjvC6u0plYVW1XztFyaN9gz9eR8T4zknroH3dzvplZLAIyX5CFu42xqcxsgrZ9dbV4iT5oLL-H00YMSkcxzIx_tDT-epP_l4zo.mp4"; // ruta relativa correcta
import { useNavigate } from "react-router-dom";


const Reels = () => {
  const videos = [video1]; // solo video1 por ahora
  const navigate = useNavigate(); // Hook para navegar al home

  return (
    <div>
       {/* Botón para ir al home */}
              <button  onClick={() => navigate("/")}>
                 Volver al Inicio
              </button>
      <h1>Reels</h1>
      {videos.map((video, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <video width="480" height="270" controls>
            <source src={video} type="video/mp4" />
            Tu navegador no soporta videos HTML5.
          </video>
        </div>
      ))}
    </div>
  );
};

export default Reels;