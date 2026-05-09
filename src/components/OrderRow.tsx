import { MENU } from "../constants";
import "./Order.css";

interface Props {
  name: string;
  count: number;
  onRemove: () => void;
}

const OrderRow = ({ name, count, onRemove }: Props) => {
  const menuItem = MENU.find((m) => m.name === name);
  const itemTotalPrice = menuItem ? menuItem.price * count : 0;

  return (
    <div className="order-row">
      <div className="order-info">
        <span className="order-name">{name}</span>
        <span className="order-count">x{count}</span>
        <span className="order-price">= {itemTotalPrice} KGS</span>
      </div>
      <button type="button" onClick={onRemove} className="btn-remove">
        Remove
      </button>
    </div>
  );
};

export default OrderRow;
