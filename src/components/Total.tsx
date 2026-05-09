import "./Total.css";

interface Props {
  value: number;
}

const Total = ({ value }: Props) => {
  return (
    <div className="total-price">
      <strong>Total price: {value} KGS</strong>
    </div>
  );
};

export default Total;
