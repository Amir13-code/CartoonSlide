import { useState } from "react";
import ZerGame from "./components/ZerGame";

function App() {
  const [leftNumber, setLeftNumber] = useState("BUTONA KLIKLƏ");
  const [rightNumber, setRightNumber] = useState("BUTONA KLIKLƏ");

  const zerAt = () => {
    setLeftNumber(Math.floor(Math.random() * 6) + 1);
    setRightNumber(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <ZerGame leftNumber={leftNumber} rightNumber={rightNumber} zerAt={zerAt} />
  );
}

export default App;