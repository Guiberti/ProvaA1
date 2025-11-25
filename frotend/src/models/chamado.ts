export interface ChamadoApi {
  chamadoId: string;
  descricao: string;
  criadoEm: string;
  status: "Aberto" | "Em atendimento" | "Resolvido";
}

export interface AlterarStatus {
  status: "Em atendimento" | "Resolvido";
}
