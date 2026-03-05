import React from "react";
import "./DietCard.css";

const proteinPlan = {
  title: "Ganar Masa Muscular 💪",
  week: [
    {
      day: "Lunes",
      breakfast: { name: "Avena con huevo y plátano", portion: "80g avena + 3 huevos + 1 plátano", protein: 25, carbs: 60, fat: 10 },
      snack: { name: "Yogur griego con nueces", portion: "200g yogur + 30g nueces", protein: 15, carbs: 20, fat: 12 },
      lunch: { name: "Pollo con arroz integral y verduras", portion: "150g pollo + 100g arroz + 150g verduras", protein: 35, carbs: 55, fat: 8 },
      afternoon: { name: "Batido de proteína + manzana", portion: "1 scoop proteína + 1 manzana", protein: 25, carbs: 25, fat: 2 },
      dinner: { name: "Salmón con quinoa y espinacas", portion: "150g salmón + 80g quinoa + 100g espinaca", protein: 30, carbs: 35, fat: 12 },
    },
    {
      day: "Martes",
      breakfast: { name: "Tortilla de claras y avena", portion: "4 claras + 50g avena + 1 kiwi", protein: 28, carbs: 50, fat: 6 },
      snack: { name: "Batido de proteína + almendras", portion: "1 scoop proteína + 30g almendras", protein: 25, carbs: 15, fat: 12 },
      lunch: { name: "Ternera con patata asada y brócoli", portion: "150g ternera + 150g patata + 150g brócoli", protein: 35, carbs: 45, fat: 10 },
      afternoon: { name: "Requesón con fruta", portion: "150g requesón + 1 pera", protein: 20, carbs: 20, fat: 5 },
      dinner: { name: "Pechuga de pollo con arroz y espárragos", portion: "150g pollo + 100g arroz + 100g espárragos", protein: 30, carbs: 40, fat: 8 },
    },
    {
      day: "Miércoles",
      breakfast: { name: "Avena con mantequilla de maní y frutas", portion: "50g avena + 1 cda mantequilla maní + 50g frutos rojos", protein: 20, carbs: 45, fat: 10 },
      snack: { name: "Yogur griego con semillas de chía", portion: "200g yogur + 10g chía", protein: 15, carbs: 15, fat: 6 },
      lunch: { name: "Pechuga de pollo con batata y brócoli", portion: "150g pollo + 150g batata + 150g brócoli", protein: 35, carbs: 50, fat: 7 },
      afternoon: { name: "Batido de proteína + plátano", portion: "1 scoop proteína + 1 plátano", protein: 25, carbs: 25, fat: 2 },
      dinner: { name: "Salmón al horno con quinoa y espinacas", portion: "150g salmón + 80g quinoa + 100g espinaca", protein: 30, carbs: 35, fat: 12 },
    },
    {
      day: "Jueves",
      breakfast: { name: "Tortilla de claras con avena y frutas", portion: "4 claras + 50g avena + 50g frutos rojos", protein: 28, carbs: 50, fat: 6 },
      snack: { name: "Batido de proteína + almendras", portion: "1 scoop proteína + 30g almendras", protein: 25, carbs: 15, fat: 12 },
      lunch: { name: "Ternera con arroz integral y verduras", portion: "150g ternera + 100g arroz + 150g verduras", protein: 35, carbs: 50, fat: 10 },
      afternoon: { name: "Requesón con fruta", portion: "150g requesón + 1 manzana", protein: 20, carbs: 20, fat: 5 },
      dinner: { name: "Pollo al horno con batata y brócoli", portion: "150g pollo + 150g batata + 150g brócoli", protein: 30, carbs: 40, fat: 8 },
    },
    {
      day: "Viernes",
      breakfast: { name: "Avena con huevo y plátano", portion: "80g avena + 3 huevos + 1 plátano", protein: 25, carbs: 60, fat: 10 },
      snack: { name: "Yogur griego con nueces", portion: "200g yogur + 30g nueces", protein: 15, carbs: 20, fat: 12 },
      lunch: { name: "Pechuga de pollo con arroz integral y verduras", portion: "150g pollo + 100g arroz + 150g verduras", protein: 35, carbs: 55, fat: 8 },
      afternoon: { name: "Batido de proteína + manzana", portion: "1 scoop proteína + 1 manzana", protein: 25, carbs: 25, fat: 2 },
      dinner: { name: "Salmón con quinoa y espinacas", portion: "150g salmón + 80g quinoa + 100g espinaca", protein: 30, carbs: 35, fat: 12 },
    },
    {
      day: "Sábado",
      breakfast: { name: "Tostadas integrales con aguacate y huevo", portion: "2 rebanadas pan + 1/2 aguacate + 2 huevos", protein: 20, carbs: 30, fat: 12 },
      snack: { name: "Batido de proteína + almendras", portion: "1 scoop proteína + 30g almendras", protein: 25, carbs: 15, fat: 12 },
      lunch: { name: "Pechuga de pavo con quinoa y verduras", portion: "150g pavo + 80g quinoa + 150g verduras", protein: 35, carbs: 45, fat: 8 },
      afternoon: { name: "Requesón con fruta", portion: "150g requesón + 1 kiwi", protein: 20, carbs: 15, fat: 5 },
      dinner: { name: "Pollo al horno con batata y espárragos", portion: "150g pollo + 150g batata + 100g espárragos", protein: 30, carbs: 35, fat: 8 },
    },
    {
      day: "Domingo",
      breakfast: { name: "Avena con huevo y plátano", portion: "80g avena + 3 huevos + 1 plátano", protein: 25, carbs: 60, fat: 10 },
      snack: { name: "Yogur griego con nueces", portion: "200g yogur + 30g nueces", protein: 15, carbs: 20, fat: 12 },
      lunch: { name: "Pechuga de pollo con arroz integral y verduras", portion: "150g pollo + 100g arroz + 150g verduras", protein: 35, carbs: 55, fat: 8 },
      afternoon: { name: "Batido de proteína + manzana", portion: "1 scoop proteína + 1 manzana", protein: 25, carbs: 25, fat: 2 },
      dinner: { name: "Salmón con quinoa y espinacas", portion: "150g salmón + 80g quinoa + 100g espinaca", protein: 30, carbs: 35, fat: 12 },
    },
  ]
};

function DietCardProtein() {
  return (
    <div className="dietcard-container">
      <h2>{proteinPlan.title}</h2>
      {proteinPlan.week.map((day, index) => (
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

export default DietCardProtein;