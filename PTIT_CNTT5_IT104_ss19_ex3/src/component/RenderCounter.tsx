import { useState, useRef } from "react";

function RenderCounter() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);
  renderCount.current += 1;
  return (
    <div>
      <h2>Render Counter</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Số lần render: {renderCount.current -1}</p>
    </div>
  );
}

export default RenderCounter;
