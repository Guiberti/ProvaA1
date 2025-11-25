import React, { useEffect, useState } from "react";
import { ChamadoApi } from "../../../models/chamado";

type Props = {
  item: ChamadoApi;
  onSave: (id: string, novoStatus: "Em atendimento" | "Resolvido") => void;
  onCancel: () => void;
};

export default function AlterarChamado({ item, onSave, onCancel }: Props) {
  const [status, setStatus] = useState<"Em atendimento" | "Resolvido">(
    item.status === "Resolvido" ? "Resolvido" : "Em atendimento"
  );
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    setStatus(item.status === "Resolvido" ? "Resolvido" : "Em atendimento");
  }, [item]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    onSave(item.chamadoId, status);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Alterar Chamado</h2>
      {erro && <p>{erro}</p>}

      <div>
        <strong>ID:</strong> {item.chamadoId}
      </div>

      <div>
        <strong>Descrição:</strong>
        <div>{item.descricao}</div>
      </div>

      <div>
        <label>
          Status:
          <select value={status} onChange={(e) => setStatus(e.target.value as any)}>
            <option value="Em atendimento">Em atendimento</option>
            <option value="Resolvido">Resolvido</option>
          </select>
        </label>
      </div>

      <button type="submit">Salvar</button>
      <button type="button" onClick={onCancel}>Cancelar</button>
    </form>
  );
}
