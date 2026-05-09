import type { OrderItem } from "../types";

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
            <div
              key={item.name}
              className="order-row"
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <span>
                <strong>{item.name}</strong> x {item.count}
              </span>
              <button
                onClick={() => onRemoveOne(item.name)}
                className="btn-remove"
              >
                Cancel
              </button>
            </div>
          ))}

          <hr />
          <button
            onClick={onClearAll}
            className="btn-clear-all"
            style={{ marginTop: "10px", width: "100%" }}
          >
            Cancel all
          </button>
        </>
      )}
    </div>
  );
};

export default Order;
