interface Props {
  value: number;
}

const Total = ({ value }: Props) => {
  return (
    <div
      className="total-price"
      style={{ marginTop: "20px", fontSize: "1.2rem" }}
    >
      <strong>Total price: {value} KGS</strong>
    </div>
  );
};

export default Total;
