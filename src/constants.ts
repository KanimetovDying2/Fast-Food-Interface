import type { Ingredient } from "./types";
import colaImg from "./assets/Cola.jpg";
import hamburgerImg from "./assets/Hamburger.jpg";
import pizzaImg from "./assets/Pizza.jpg";
import saladImg from "./assets/Salad.jpg";
import lagmanImg from "./assets/Lagman.jpg";
import borshImg from "./assets/Borsh.jpg";

export const MENU: Ingredient[] = [
  { name: "Cola", price: 50, image: colaImg },
  { name: "Hamburger", price: 210, image: hamburgerImg },
  { name: "Pizza", price: 300, image: pizzaImg },
  { name: "Salad", price: 115, image: saladImg },
  { name: "Lagman", price: 200, image: lagmanImg },
  { name: "Borsh", price: 150, image: borshImg },
];
