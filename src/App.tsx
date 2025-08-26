import { useState } from "react";
import { Toaster } from "sonner";
import InputScreen from "./components/InputScreen";
import DisplayScreen from "./components/DisplayScreen";
import ControlScreen from "./components/ControlScreen";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<"input" | "display" | "control">("input");

  const renderScreen = () => {
    switch (currentScreen) {
      case "input":
        return <InputScreen onNavigate={setCurrentScreen} />;
      case "display":
        return <DisplayScreen onNavigate={setCurrentScreen} />;
      case "control":
        return <ControlScreen onNavigate={setCurrentScreen} />;
      default:
        return <InputScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {renderScreen()}
      <Toaster position="top-center" />
    </div>
  );
}
