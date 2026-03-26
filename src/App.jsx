import { useEffect, useState } from "react";
import "./App.css";

//define the logic outside the app component 
const createRandomHex = () => {
  let randomHex = Math.floor(Math.random() * 0xffffff).toString(16);
  return `#${randomHex.padStart(6, "0")}`;
}
function App() {
  //1. memory: an array to hold the 5 hex strings
  const [colors, setColors] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (color, index) => {
    navigator.clipboard.writeText(color);
    setCopiedIndex(index);

    setTimeout(() => setCopiedIndex(null), 1500);
  };

  //2. The generator function.
  const generatePalette = () => {
    const newColors = Array.from({ length: 5 },
      createRandomHex
    );
    //update the state (this triggers the UI refresh)
    setColors(newColors);
  };

  //3. run once when the app first opens
  useEffect(() => {
    generatePalette();
  }, []);

  return (
    <div className="container">
      <h1>Color Palette Generator (React)</h1>
      <div className="palette-grid">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-card"
            onClick={() => copyToClipboard(color, index)}
          >
            <div className="rect-box" style={{ backgroundColor: color }}></div>
            <span>{copiedIndex === index ? "COPIED!" : color}</span>
          </div>
        ))}
      </div>
      <button className="refresh-btn" onClick={generatePalette}>
        Generate New Palette
      </button>
    </div>
  );
}
export default App;