import { useState, useEffect } from "react";
import { subscribeToLeads, type Lead } from "../firebase/firestore-db";
import { KanbanCard } from "./KanbanCard";

export const KanbanBoard = () => {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToLeads((fetchedLeads) => {
      setLeads(fetchedLeads);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const columns: Lead["stage"][] = ["Lead", "Em Negociação", "Venda Fechada"];

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto">
      <div className="p-4 bg-white shadow-sm font-bold text-lg border-b">
        CRM Kanban
      </div>

      <div className="p-2 space-y-4">
        {columns.map((column) => (
          <div key={column} className="bg-gray-200 rounded p-2">
            <h3 className="font-semibold mb-2 px-1">{column}</h3>
            <div className="min-h-[50px]">
              {leads
                .filter((lead) => lead.stage === column)
                .map((lead) => (
                  <KanbanCard key={lead.id} lead={lead} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
