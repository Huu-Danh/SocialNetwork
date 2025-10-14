import { useEffect, useState } from "react";
import "./App.css";

function App() {
	  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Giả lập quá trình load (ví dụ 2 giây)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <img
          src="/src/assets/react.svg"
          alt="Logo"
          className="w-20 h-20 animate-pulse"
        />
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Trang chủ mạng xã hội</h1>
      {/* Các component khác */}
    </div>
  );
}

export default App;
