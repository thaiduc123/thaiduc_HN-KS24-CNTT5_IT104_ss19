import { useEffect, useState } from "react";

function KeyTracker() {
  const [lastKey, setLastKey] = useState<string>("");
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setLastKey(e.key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  return (
    <div>
      <h2>Phím vừa nhấn:</h2>
      {lastKey}
    </div>
  );
}

export default KeyTracker;
