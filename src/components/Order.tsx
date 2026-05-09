import type { OrderItem } from "../types";
import OrderRow from "./OrderRow";
import "./Order.css";

interface Props {
  items: OrderItem[];
  onRemoveOne: (name: string) => void;
  onClearAll: () => void;
}

const Order = ({ items, onRemoveOne, onClearAll }: Props) => {
  return (
    <div className="order-details">
      <h2>Order Details</h2>

      {items.length === 0 ? (
        <p>Order is empty! Please add some items!</p>
      ) : (
        <>
          {items.map((item) => (
            <OrderRow
              key={item.name}
              name={item.name}
              count={item.count}
              onRemove={() => onRemoveOne(item.name)}
            />
          ))}
          <hr />
          <button type="button" onClick={onClearAll} className="btn-clear-all">
            Remove All
          </button>
        </>
      )}
    </div>
  );
};

export default Order;
