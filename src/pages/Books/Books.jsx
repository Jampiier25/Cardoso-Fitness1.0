import React, { useState } from "react";
import "./Books.css";
import { useNavigate } from "react-router-dom";

const books = [
  {
    month: "Enero",
    title: "Así habló Zaratustra",
    author: "Friedrich Nietzsche",
    quote: "El hombre es algo que debe ser superado. Lo que tienes que hacer, lo debes hacer por ti mismo.",
    summary: "Una obra filosófica que combina narrativa y ensayo sobre la superación personal, la voluntad de poder y la auto-disciplina, aplicable al desarrollo personal y deportivo."
  },
  {
    month: "Febrero",
    title: "Humano, demasiado humano",
    author: "Friedrich Nietzsche",
    quote: "La moral es el instinto de un grupo que se impone sobre el individuo.",
    summary: "Ensayo que mezcla filosofía con psicología del comportamiento humano, explorando cómo la autodisciplina y la reflexión personal impactan en la vida activa."
  },
  {
    month: "Marzo",
    title: "Crimen y Castigo",
    author: "Fiodor Dostoievski",
    quote: "El hombre no puede vivir sin pasión, pero sí debe dominarla.",
    summary: "Novela que examina la ética, la responsabilidad y el control de los impulsos, útil para entender la mente en contextos de esfuerzo y disciplina."
  },
  {
    month: "Abril",
    title: "El hombre en busca de sentido",
    author: "Viktor E. Frankl",
    quote: "Cuando ya no podemos cambiar una situación, tenemos el desafío de cambiarnos a nosotros mismos.",
    summary: "Explora la resiliencia y la búsqueda de sentido, inspirando mentalidad positiva y fuerza de voluntad en entrenamientos y objetivos personales."
  },
  {
    month: "Mayo",
    title: "Meditaciones",
    author: "Marco Aurelio",
    quote: "La felicidad depende de ti mismo. Sé dueño de tu mente y no dejes que el mundo la domine.",
    summary: "Reflexiones de un emperador estoico sobre disciplina, autocontrol y automejora aplicables a la constancia deportiva."
  },
  {
    month: "Junio",
    title: "El arte de la guerra",
    author: "Sun Tzu",
    quote: "Conócete a ti mismo y conoce a tu enemigo y en cien batallas nunca estarás en peligro.",
    summary: "Estrategias y disciplina mental que se pueden aplicar al deporte, la planificación de rutinas y la superación de desafíos personales."
  },
  {
    month: "Julio",
    title: "El Tao de la Física",
    author: "Fritjof Capra",
    quote: "La ciencia moderna y la sabiduría oriental se encuentran en la percepción del universo.",
    summary: "Un libro que fusiona física y filosofía oriental, ideal para comprender la armonía entre cuerpo y mente en el rendimiento físico."
  },
  {
    month: "Agosto",
    title: "El juego interior del tenis",
    author: "W. Timothy Gallwey",
    quote: "El verdadero adversario está dentro de ti. Vencer la mente es ganar el juego.",
    summary: "Guía de cómo el control mental impacta el rendimiento deportivo, aplicable a cualquier disciplina y entrenamiento personal."
  },
  {
    month: "Septiembre",
    title: "El mito de Sísifo",
    author: "Albert Camus",
    quote: "Debemos imaginar a Sísifo feliz mientras empuja su roca, porque lucha y persiste.",
    summary: "Reflexión sobre el absurdo y la perseverancia, ideal para aprender a disfrutar del proceso en el deporte y la vida."
  },
  {
    month: "Octubre",
    title: "El gran diseño",
    author: "Stephen Hawking / Leonard Mlodinow",
    quote: "El universo no necesita un creador; la comprensión y disciplina nos dan libertad.",
    summary: "Fomenta pensamiento crítico y curiosidad científica, enseñando disciplina intelectual y enfoque, aplicable al rendimiento personal."
  },
  {
    month: "Noviembre",
    title: "La sabiduría del eneagrama",
    author: "Don Richard Riso & Russ Hudson",
    quote: "Conocer tu tipo de personalidad te permite dominar tus motivaciones y mejorar tu disciplina.",
    summary: "Psicología aplicada a la auto-comprensión, motivación y hábitos, clave para mantener rutinas de deporte y crecimiento personal."
  },
  {
    month: "Diciembre",
    title: "Zen en el arte de lanzar",
    author: "Ray Bradbury",
    quote: "La práctica constante y apasionada es el camino hacia la maestría.",
    summary: "Reflexiones sobre disciplina, constancia y pasión, enseñando que la práctica consciente es esencial para cualquier logro físico o intelectual."
  }
];

function Books() {
  const [selectedBook, setSelectedBook] = useState(null);
  const navigate = useNavigate(); // Hook para navegar al home

  return (
    <section className="books-section">
        {/* Botón para ir al home */}
              <button  onClick={() => navigate("/")}>
                 Volver al Inicio
              </button>
      <h2>Lecturas Mensuales: Filosofía y Deporte</h2>
      <p>12 libros para inspirarte cada mes con filosofía, disciplina y rendimiento personal.</p>

      {!selectedBook && (
        <div className="books-cards">
          {books.map((book, index) => (
            <div key={index} className="book-card" onClick={() => setSelectedBook(book)}>
              <h3>{book.title}</h3>
              <h4>{book.author}</h4>
              <p className="book-quote">"{book.quote}"</p>
              <span className="book-month">{book.month}</span>
            </div>
          ))}
        </div>
      )}

      {selectedBook && (
        <div className="book-detail">
          <button className="back-button" onClick={() => setSelectedBook(null)}>
            ← Volver a la lista
          </button>
          <h2>{selectedBook.title}</h2>
          <h4>{selectedBook.author}</h4>
          <p className="book-quote">"{selectedBook.quote}"</p>
          <p className="book-summary">{selectedBook.summary}</p>
          <span className="book-month">{selectedBook.month}</span>
        </div>
      )}
    </section>
  );
}

export default Books;