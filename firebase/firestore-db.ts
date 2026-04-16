import { collection, addDoc, updateDoc, doc, onSnapshot, query } from "firebase/firestore";
import { db } from "./config";

// Type definitions
export interface Lead {
  id?: string;
  name: string;
  phone: string;
  stage: "Lead" | "Em Negociação" | "Venda Fechada";
}

// Add a new lead
export const addLead = async (leadData: Omit<Lead, "id">) => {
  try {
    const docRef = await addDoc(collection(db, "leads"), leadData);
    return docRef.id;
  } catch (e) {
    console.error("Error adding document: ", e);
    throw e;
  }
};

// Update lead stage
export const updateLeadStage = async (id: string, newStage: Lead["stage"]) => {
  try {
    const leadRef = doc(db, "leads", id);
    await updateDoc(leadRef, {
      stage: newStage
    });
  } catch (e) {
    console.error("Error updating document: ", e);
    throw e;
  }
};

// Listen to leads in real-time
export const subscribeToLeads = (callback: (leads: Lead[]) => void) => {
  const q = query(collection(db, "leads"));
  return onSnapshot(q, (querySnapshot) => {
    const leads: Lead[] = [];
    querySnapshot.forEach((doc) => {
      leads.push({ id: doc.id, ...doc.data() } as Lead);
    });
    callback(leads);
  });
};
