import type { Lead } from "../firebase/firestore-db";
import { updateLeadStage } from "../firebase/firestore-db";

interface KanbanCardProps {
  lead: Lead;
}

export const KanbanCard = ({ lead }: KanbanCardProps) => {
  const handleMove = async (newStage: Lead["stage"]) => {
    if (lead.id) {
      await updateLeadStage(lead.id, newStage);
    }
  };

  return (
    <div className="bg-white p-3 rounded shadow mb-2 text-sm">
      <div className="font-bold">{lead.name}</div>
      <div className="text-gray-600 text-xs mb-2">{lead.phone}</div>

      <div className="flex flex-col gap-1 mt-2">
        {lead.stage !== "Lead" && (
          <button
            onClick={() => handleMove("Lead")}
            className="text-xs bg-gray-100 hover:bg-gray-200 py-1 px-2 rounded w-full text-left"
          >
            Mover para Lead
          </button>
        )}
        {lead.stage !== "Em Negociação" && (
          <button
            onClick={() => handleMove("Em Negociação")}
            className="text-xs bg-gray-100 hover:bg-gray-200 py-1 px-2 rounded w-full text-left"
          >
            Mover para Negociação
          </button>
        )}
        {lead.stage !== "Venda Fechada" && (
          <button
            onClick={() => handleMove("Venda Fechada")}
            className="text-xs bg-gray-100 hover:bg-gray-200 py-1 px-2 rounded w-full text-left"
          >
            Mover para Fechada
          </button>
        )}
      </div>
    </div>
  );
};