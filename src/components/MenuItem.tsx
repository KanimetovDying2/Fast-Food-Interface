import "./MenuItem.css";
import type { Ingredient } from "../types";

interface Props {
  item: Ingredient;
  onClick: () => void;
}

const MenuItem = ({ item, onClick }: Props) => {
  return (
    <button type="button" className="menu-item" onClick={onClick}>
      <img src={item.image} alt={item.name} />
      <div className="menu-item-info">
        <span className="item-name">{item.name}</span>
        <span className="item-price">Price: {item.price} KGS</span>
      </div>
    </button>
  );
};

export default MenuItem;
