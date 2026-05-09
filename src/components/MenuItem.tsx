import type { Ingredient } from "../types";

interface Props {
  item: Ingredient;
  onClick: () => void;
}

const MenuItem = ({ item, onClick }: Props) => {
  return (
    <button className="menu-item" onClick={onClick}>
      <img src={item.image} alt={item.name} style={{ width: "50px" }} />
      <div className="menu-item-info">
        <strong>{item.name}</strong>
        <span>Price: {item.price} KGS</span>
      </div>
    </button>
  );
};

export default MenuItem;
