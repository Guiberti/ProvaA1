import React from "react";
import { ChamadoApi } from "../../../models/chamado";
import Listar from "./Listar";

type Props = {
  itens: ChamadoApi[];
  onEditar: (item: ChamadoApi) => void;
  onAtualizarStatus: (id: string, novoStatus: "Em atendimento" | "Resolvido") => void;
};

export default function NaoResolvidos({ itens, onEditar, onAtualizarStatus }: Props) {
  const filtrados = itens.filter(i => i.status !== "Resolvido");
  return (
    <Listar
      itens={filtrados}
      onEditar={onEditar}
      onAtualizarStatus={onAtualizarStatus}
      titulo="Chamados Não Resolvidos"
    />
  );
}
