import { useState } from "react";
import { MENU } from "./constants";
import type { OrderItem } from "./types";
import MenuItem from "./components/MenuItem";
import Order from "./components/Order";
import Total from "./components/Total";
import "./App.css";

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

  const totalPrice = order.reduce((acc, orderItem) => {
    const menuItem = MENU.find((m) => m.name === orderItem.name);
    return acc + (menuItem ? menuItem.price * orderItem.count : 0);
  }, 0);

  return (
    <div className="container">
      <div className="order-side">
        <Order items={order} onRemoveOne={removeOne} onClearAll={clearAll} />
        {order.length > 0 && <Total value={totalPrice} />}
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
