import type { PlasmoCSConfig } from "plasmo";
import { AuthProvider } from "../components/AuthProvider";
import { KanbanBoard } from "../components/KanbanBoard";
import cssText from "data-text:../styles/globals.css";
import { useState } from "react";

export const config: PlasmoCSConfig = {
  matches: ["https://web.whatsapp.com/*"],
};

export const getStyle = () => {
  const style = document.createElement("style");
  style.textContent = cssText;
  return style;
};

// Plasmo creates a shadow DOM. We render our UI inside it.
const SidePanelOverlay = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-20 right-0 z-50 bg-blue-500 text-white p-2 rounded-l-md shadow-lg"
      >
        {isOpen ? "➔" : "CRM"}
      </button>

      {isOpen && (
        <div className="fixed top-0 right-0 h-full w-[350px] bg-white shadow-2xl z-[9999] border-l border-gray-200 overflow-hidden flex flex-col">
          <AuthProvider>
            <KanbanBoard />
          </AuthProvider>
        </div>
      )}
    </>
  );
};

export default SidePanelOverlay;