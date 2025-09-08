import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("grey");

  return (
    <>
      <div
        className="w-full h-screen duration-500 ease-in-out transition-colors flex flex-col items-center justify-center"
        style={{ backgroundColor: color }}
      >
        {/* Current Color Text */}
        <h1
          className="mb-8 text-3xl font-bold px-6 py-3 rounded-xl shadow-2xl backdrop-blur-md transition-all duration-500"
          style={{
            backgroundColor: "rgba(255,255,255,0.3)",
            color: color === "yellow" || color === "pink" ? "black" : "white",
            textShadow: `0 0 10px ${color}, 0 0 20px ${color}`
          }}
        >
          Current Color: {color.toUpperCase()}
        </h1>

        {/* Color Buttons */}
        <div className="flex flex-wrap justify-center gap-3 rounded-full bg-white px-3 py-2 text-white shadow-lg backdrop-blur-md bg-opacity-80">
          <button
            onClick={() => setColor("red")}
            className="px-4 py-1 rounded-full shadow-lg outline-none text-white transition transform hover:scale-110 hover:shadow-2xl duration-300"
            style={{ backgroundColor: "red" }}
          >
            Red
          </button>
          <button
            onClick={() => setColor("green")}
            className="px-4 py-1 rounded-full shadow-lg outline-none text-white transition transform hover:scale-110 hover:shadow-2xl duration-300"
            style={{ backgroundColor: "green" }}
          >
            Green
          </button>
          <button
            onClick={() => setColor("blue")}
            className="px-4 py-1 rounded-full shadow-lg outline-none text-white transition transform hover:scale-110 hover:shadow-2xl duration-300"
            style={{ backgroundColor: "blue" }}
          >
            Blue
          </button>
          <button
            onClick={() => setColor("yellow")}
            className="px-4 py-1 rounded-full shadow-lg outline-none text-black transition transform hover:scale-110 hover:shadow-2xl duration-300"
            style={{ backgroundColor: "yellow" }}
          >
            Yellow
          </button>
          <button
            onClick={() => setColor("pink")}
            className="px-4 py-1 rounded-full shadow-lg outline-none text-black transition transform hover:scale-110 hover:shadow-2xl duration-300"
            style={{ backgroundColor: "pink" }}
          >
            Pink
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
