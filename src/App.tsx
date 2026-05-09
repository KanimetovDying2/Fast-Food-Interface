import { useState } from "react";
import { MENU } from "./constants";
import type { OrderItem } from "./types";
import MenuItem from "./components/MenuItem";
import "./App.css";

const App = () => {
  const [order, setOrder] = useState<OrderItem[]>([]);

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
      <div className="order-details">
        <h2>Order Details</h2>
        {order.length === 0 ? (
          <p>Order is empty! Please add some items!</p>
        ) : (
          <>
            {order.map((item) => (
              <div key={item.name} className="order-row">
                <strong>{item.name}</strong>
                <span> x {item.count}</span>
              </div>
            ))}
          </>
        )}
      </div>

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
