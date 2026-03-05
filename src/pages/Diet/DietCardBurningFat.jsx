import React from "react";
import "./DietCard.css";

const burningFatPlan = {
  title: "Quemar Grasa 🔥",
  week: [
    {
      day: "Lunes",
      breakfast: { name: "Batido verde con avena", portion: "200ml leche + 30g avena + 1 manzana + espinacas", protein: 15, carbs: 35, fat: 5 },
      snack: { name: "Yogur griego con nueces", portion: "200g yogur + 20g nueces", protein: 15, carbs: 15, fat: 10 },
      lunch: { name: "Ensalada de pollo y quinoa", portion: "150g pollo + 80g quinoa + 100g verduras", protein: 30, carbs: 40, fat: 8 },
      afternoon: { name: "Batido de proteína + frutos rojos", portion: "1 scoop proteína + 100g frutos rojos", protein: 25, carbs: 20, fat: 2 },
      dinner: { name: "Salmón al horno con espárragos", portion: "150g salmón + 150g espárragos", protein: 28, carbs: 10, fat: 12 },
    },
    {
      day: "Martes",
      breakfast: { name: "Tortilla de claras con tomate y champiñones", portion: "4 claras + 100g champiñones + 50g tomate", protein: 20, carbs: 10, fat: 5 },
      snack: { name: "Batido de proteína + almendras", portion: "1 scoop proteína + 30g almendras", protein: 25, carbs: 15, fat: 12 },
      lunch: { name: "Pechuga de pavo con batata y brócoli", portion: "150g pavo + 150g batata + 100g brócoli", protein: 30, carbs: 35, fat: 6 },
      afternoon: { name: "Requesón con fruta", portion: "150g requesón + 1 pera", protein: 20, carbs: 20, fat: 5 },
      dinner: { name: "Merluza al vapor con ensalada", portion: "150g merluza + 100g lechuga + 50g pepino", protein: 25, carbs: 8, fat: 4 },
    },
    {
      day: "Miércoles",
      breakfast: { name: "Yogur griego con avena y frutos rojos", portion: "200g yogur + 30g avena + 50g frutos rojos", protein: 20, carbs: 40, fat: 6 },
      snack: { name: "Batido de proteína + nueces", portion: "1 scoop proteína + 20g nueces", protein: 25, carbs: 10, fat: 10 },
      lunch: { name: "Tacos de lechuga con atún", portion: "150g atún + 3 hojas de lechuga + verduras", protein: 28, carbs: 12, fat: 4 },
      afternoon: { name: "Manzana + 2 claras cocidas", portion: "1 manzana + 2 claras", protein: 10, carbs: 20, fat: 0 },
      dinner: { name: "Pollo al limón con calabacín al vapor", portion: "150g pollo + 150g calabacín", protein: 30, carbs: 10, fat: 6 },
    },
    {
      day: "Jueves",
      breakfast: { name: "Smoothie de proteína y plátano", portion: "1 scoop proteína + 1 plátano + 200ml leche almendra", protein: 25, carbs: 30, fat: 4 },
      snack: { name: "Yogur griego con almendras", portion: "200g yogur + 20g almendras", protein: 15, carbs: 10, fat: 10 },
      lunch: { name: "Ensalada de garbanzos y verduras", portion: "100g garbanzos + 150g verduras + 1 cda aceite oliva", protein: 18, carbs: 35, fat: 8 },
      afternoon: { name: "Batido de proteína + frutos rojos", portion: "1 scoop proteína + 100g frutos rojos", protein: 25, carbs: 20, fat: 2 },
      dinner: { name: "Filete de ternera con brócoli al vapor", portion: "150g ternera + 150g brócoli", protein: 30, carbs: 10, fat: 10 },
    },
    {
      day: "Viernes",
      breakfast: { name: "Avena con claras de huevo y canela", portion: "50g avena + 4 claras + canela", protein: 22, carbs: 40, fat: 4 },
      snack: { name: "Batido de proteína + almendras", portion: "1 scoop proteína + 30g almendras", protein: 25, carbs: 15, fat: 12 },
      lunch: { name: "Pavo a la plancha con ensalada de tomate y pepino", portion: "150g pavo + 100g tomate + 50g pepino", protein: 30, carbs: 10, fat: 5 },
      afternoon: { name: "Requesón con fruta", portion: "150g requesón + 1 kiwi", protein: 20, carbs: 15, fat: 5 },
      dinner: { name: "Merluza con calabaza asada", portion: "150g merluza + 150g calabaza", protein: 25, carbs: 15, fat: 5 },
    },
    {
      day: "Sábado",
      breakfast: { name: "Tostadas integrales con aguacate y huevo", portion: "2 rebanadas + 1/2 aguacate + 2 huevos", protein: 20, carbs: 30, fat: 12 },
      snack: { name: "Batido de proteína + frutos secos", portion: "1 scoop proteína + 20g nueces", protein: 25, carbs: 10, fat: 10 },
      lunch: { name: "Ensalada de salmón y espinacas", portion: "150g salmón + 100g espinacas + 50g quinoa", protein: 28, carbs: 25, fat: 10 },
      afternoon: { name: "Requesón con fruta", portion: "150g requesón + 1 pera", protein: 20, carbs: 20, fat: 5 },
      dinner: { name: "Pollo a la plancha con verduras al vapor", portion: "150g pollo + 150g verduras", protein: 30, carbs: 10, fat: 5 },
    },
    {
      day: "Domingo",
      breakfast: { name: "Batido de frutos rojos y proteína", portion: "200ml leche + 1 scoop proteína + 100g frutos rojos", protein: 25, carbs: 25, fat: 4 },
      snack: { name: "Yogur griego con nueces", portion: "200g yogur + 20g nueces", protein: 15, carbs: 15, fat: 10 },
      lunch: { name: "Tacos de lechuga con pavo y verduras", portion: "150g pavo + 3 hojas de lechuga + verduras", protein: 28, carbs: 12, fat: 4 },
      afternoon: { name: "Batido de proteína + fruta", portion: "1 scoop proteína + 1 manzana", protein: 25, carbs: 20, fat: 2 },
      dinner: { name: "Filete de pescado blanco con espárragos", portion: "150g pescado + 150g espárragos", protein: 25, carbs: 10, fat: 5 },
    }
  ]
};

function DietCardBurningFat() {
  return (
    <div className="dietcard-container">
      <h2>{burningFatPlan.title}</h2>
      {burningFatPlan.week.map((day, index) => (
        <div key={index} className="day-card">
          <h3>{day.day}</h3>
          <ul>
            <li><strong>Desayuno:</strong> {day.breakfast.name} - {day.breakfast.portion} (<span className="macros">P: {day.breakfast.protein}g C: {day.breakfast.carbs}g F: {day.breakfast.fat}g</span>)</li>
            <li><strong>Media Mañana:</strong> {day.snack.name} - {day.snack.portion} (<span className="macros">P: {day.snack.protein}g C: {day.snack.carbs}g F: {day.snack.fat}g</span>)</li>
            <li><strong>Comida:</strong> {day.lunch.name} - {day.lunch.portion} (<span className="macros">P: {day.lunch.protein}g C: {day.lunch.carbs}g F: {day.lunch.fat}g</span>)</li>
            <li><strong>Merienda:</strong> {day.afternoon.name} - {day.afternoon.portion} (<span className="macros">P: {day.afternoon.protein}g C: {day.afternoon.carbs}g F: {day.afternoon.fat}g</span>)</li>
            <li><strong>Cena:</strong> {day.dinner.name} - {day.dinner.portion} (<span className="macros">P: {day.dinner.protein}g C: {day.dinner.carbs}g F: {day.dinner.fat}g</span>)</li>
          </ul>
        </div>
      ))}
    </div>
  );
}

export default DietCardBurningFat;