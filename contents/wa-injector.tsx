import type { PlasmoCSConfig } from "plasmo";
import { addLead } from "../firebase/firestore-db";
import cssText from "data-text:../styles/globals.css";

export const config: PlasmoCSConfig = {
  matches: ["https://web.whatsapp.com/*"],
};

export const getStyle = () => {
  const style = document.createElement("style");
  style.textContent = cssText;
  return style;
};

// Polling function to wait for elements to load
const waitForElement = (selector: string) => {
  return new Promise<Element | null>((resolve) => {
    if (document.querySelector(selector)) {
      return resolve(document.querySelector(selector));
    }

    const observer = new MutationObserver((mutations) => {
      if (document.querySelector(selector)) {
        resolve(document.querySelector(selector));
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  });
};

const WaInjector = () => {
  return null;
}

export default WaInjector;

// Inject the button
const initInjector = async () => {
  // WhatsApp header container
  const headerSelector = "header";

  // Create an observer to inject button when header changes/loads
  const observer = new MutationObserver(() => {
    const header = document.querySelector(headerSelector);
    if (header && !document.getElementById("kanban-add-btn")) {
      injectButton(header);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
};

const injectButton = (header: Element) => {
  const btn = document.createElement("button");
  btn.id = "kanban-add-btn";
  btn.innerText = "Add to Kanban";
  btn.style.marginLeft = "10px";
  btn.style.padding = "5px 10px";
  btn.style.backgroundColor = "#25D366"; // WhatsApp green
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.borderRadius = "5px";
  btn.style.cursor = "pointer";
  btn.style.fontWeight = "bold";
  btn.style.zIndex = "9999";

  btn.addEventListener("click", async () => {
    // Try to get contact info from the header
    // This uses generic selectors that might need updates based on WhatsApp Web DOM changes
    const titleEl = header.querySelector("span[title]");
    const name = titleEl ? titleEl.getAttribute("title") || "Unknown Contact" : "Unknown Contact";

    // Attempting to extract phone number is complex without a robust parser,
    // we use a placeholder or try to parse from the name if it's a number.
    const phone = name.replace(/[^0-9+]/g, '');

    try {
      await addLead({
        name,
        phone: phone || "No phone found",
        stage: "Lead"
      });
      alert(`Adicionado ${name} ao Kanban!`);
    } catch (error) {
      console.error("Failed to add lead", error);
      alert("Erro ao adicionar lead.");
    }
  });

  // Append to the header flex container
  const actionContainer = header.lastElementChild;
  if (actionContainer) {
    actionContainer.prepend(btn);
  } else {
    header.appendChild(btn);
  }
};

// Initialize after a short delay to allow React to mount WhatsApp
setTimeout(initInjector, 3000);