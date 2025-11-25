import React from "react";
import { ChamadoApi } from "../../../models/chamado";

type Props = {
  itens: ChamadoApi[];
  onEditar: (item: ChamadoApi) => void;
  onAtualizarStatus: (id: string, novoStatus: "Em atendimento" | "Resolvido") => void;
  titulo?: string;
};

export default function Listar({ itens, onEditar, onAtualizarStatus, titulo }: Props) {
  return (
    <div>
      <h2>{titulo || "Lista de Chamados"}</h2>
      {itens.length === 0 ? (
        <p>Nenhum chamado encontrado.</p>
      ) : (
        <ul>
          {itens.map((c) => (
            <li key={c.chamadoId}>
              <div>
                <strong>Status:</strong> {c.status}
              </div>
              <div>
                <strong>Criado em:</strong> {new Date(c.criadoEm).toLocaleString()}
              </div>
              <div>
                <strong>Descrição:</strong> {c.descricao}
              </div>
              <div>
                <button onClick={() => onAtualizarStatus(c.chamadoId, "Em atendimento")}>Marcar como Em atendimento</button>
                <button onClick={() => onAtualizarStatus(c.chamadoId, "Resolvido")}>Marcar como Resolvido</button>
                <button onClick={() => onEditar(c)}>Editar</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
