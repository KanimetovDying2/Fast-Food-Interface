import type { OrderItem } from "../types";
import { MENU } from "../constants";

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
          {items.map((item) => {
            const menuItem = MENU.find((m) => m.name === item.name);
            const itemTotalPrice = menuItem ? menuItem.price * item.count : 0;

            return (
              <div
                key={item.name}
                className="order-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                  alignItems: "center",
                }}
              >
                <span>
                  <strong>{item.name}</strong> x {item.count} - {itemTotalPrice}{" "}
                  KGS
                </span>
                <button
                  onClick={() => onRemoveOne(item.name)}
                  className="btn-remove"
                >
                  Remove
                </button>
              </div>
            );
          })}
          <hr />
          <button
            onClick={onClearAll}
            className="btn-clear-all"
            style={{ width: "100%" }}
          >
            Remove All
          </button>
        </>
      )}
    </div>
  );
};

export default Order;
