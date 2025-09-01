import { useColor } from "../../context/ColorContext";

export default function NameActionButton() {
  const { changeColor } = useColor();

  return (
    <div>
      <button
        style={{ background: "green", color: "white", marginRight: "10px" }}
        onClick={() => changeColor("green")}
      >
        Green
      </button>
      <button
        style={{ background: "pink", color: "black" }}
        onClick={() => changeColor("pink")}
      >
        Pink
      </button>
    </div>
  );
}
