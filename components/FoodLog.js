"use client";

import { useMemo, useState } from "react";
import { FOODS, FOOD_CATEGORIES } from "../data/foods";
import { sumCalories } from "../lib/calc";

const MEALS = ["Breakfast", "Lunch", "Snack", "Dinner"];

export default function FoodLog({ day, onAdd, onRemove }) {
  const [meal, setMeal] = useState("Breakfast");
  const [category, setCategory] = useState(FOOD_CATEGORIES[0]);
  const foodsInCategory = useMemo(() => FOODS.filter((f) => f.category === category), [category]);
  const [foodId, setFoodId] = useState(foodsInCategory[0]?.id || "");
  const [qty, setQty] = useState(1);

  const food = FOODS.find((f) => f.id === foodId) || foodsInCategory[0];

  function handleCategoryChange(cat) {
    setCategory(cat);
    const first = FOODS.find((f) => f.category === cat);
    setFoodId(first?.id || "");
    setQty(1);
  }

  function handleAdd() {
    if (!food || !qty) return;
    onAdd({
      id: `${Date.now()}`,
      foodId: food.id,
      name: food.name,
      unit: food.unit,
      meal,
      qty: Number(qty),
      calories: food.calories * Number(qty),
    });
  }

  const totalIntake = sumCalories(day.meals);

  return (
    <div>
      <div className="card">
        <div className="card-title">Log Food</div>
        <div className="meal-tabs">
          {MEALS.map((m) => (
            <button key={m} className={`meal-tab ${meal === m ? "active" : ""}`} onClick={() => setMeal(m)}>
              {m}
            </button>
          ))}
        </div>

        <div className="field-row">
          <div className="field">
            <label>Category</label>
            <select value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
              {FOOD_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="field" style={{ flex: 2 }}>
            <label>Food Item</label>
            <select value={foodId} onChange={(e) => setFoodId(e.target.value)}>
              {foodsInCategory.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.unit} &middot; {f.calories} kcal)
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Servings</label>
            <input type="number" min="0.5" step="0.5" value={qty} onChange={(e) => setQty(e.target.value)} />
          </div>
        </div>

        {food ? (
          <p className="helper-text">
            {qty || 0} &times; {food.unit} ={" "}
            <strong style={{ color: "var(--red)" }}>{Math.round(food.calories * (Number(qty) || 0))} kcal</strong>
          </p>
        ) : null}

        <button className="btn" onClick={handleAdd}>
          Add to {meal}
        </button>
      </div>

      <div className="card">
        <div className="card-title">
          Today's Meals
          <small>{Math.round(totalIntake)} kcal eaten</small>
        </div>
        {day.meals.length === 0 ? (
          <div className="empty-state">No food logged yet today. Add your first meal above.</div>
        ) : (
          MEALS.map((m) => {
            const items = day.meals.filter((meal) => meal.meal === m);
            if (items.length === 0) return null;
            return (
              <div className="category-block" key={m}>
                <div className="section-label">{m}</div>
                <div className="log-list">
                  {items.map((it) => (
                    <div className="log-item" key={it.id}>
                      <div className="log-item-main">
                        <div className="log-item-name">{it.name}</div>
                        <div className="log-item-meta">
                          {it.qty} &times; {it.unit}
                        </div>
                      </div>
                      <div className="log-item-cal" style={{ color: "var(--red)" }}>
                        {Math.round(it.calories)} kcal
                      </div>
                      <button className="icon-btn" onClick={() => onRemove(it.id)} aria-label="Remove food">
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
