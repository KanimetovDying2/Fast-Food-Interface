import { useState } from "react";
import { MENU } from "./constants";
import type { OrderItem } from "./types";
import MenuItem from "./components/MenuItem";
import "./App.css";
import Order from "./components/Order";

const App = () => {
  const [order, setOrder] = useState<OrderItem[]>([]);

  const removeOne = (name: string) => {
    setOrder((prevOrder) => {
      return prevOrder
        .map((item) =>
          item.name === name ? { ...item, count: item.count - 1 } : item,
        )
        .filter((item) => item.count > 0);
    });
  };

  const clearAll = () => {
    setOrder([]);
  };

  const addItem = (name: string) => {
    setOrder((prevOrder) => {
      const existingIndex = prevOrder.findIndex((item) => item.name === name);

      if (existingIndex !== -1) {
        const newOrder = [...prevOrder];
        newOrder[existingIndex] = {
          ...newOrder[existingIndex],
          count: newOrder[existingIndex].count + 1,
        };
        return newOrder;
      }

      return [...prevOrder, { name, count: 1 }];
    });
  };

  return (
    <div className="container">
      <Order items={order} onRemoveOne={removeOne} onClearAll={clearAll} />
      <div className="menu-items">
        <h2>Add items</h2>
        <div className="menu-grid">
          {MENU.map((item) => (
            <MenuItem
              key={item.name}
              item={item}
              onClick={() => addItem(item.name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
