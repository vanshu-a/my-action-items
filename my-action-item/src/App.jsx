import { ColorProvider } from "./context/ColorContext";
import DisplayName from "./components/DisplayName";
import NameAction from "./components/NameActionButton";

export default function App() {
  return (
    <ColorProvider>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <DisplayName />
        <NameAction />
      </div>
    </ColorProvider>
  );
}
