import React, { useState } from "react";

type Props = {
  onSave: (descricao: string) => void;
};

export default function CadastrarChamado({ onSave }: Props) {
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!descricao.trim()) {
      setErro("Descrição é obrigatória");
      return;
    }
    setErro(null);
    onSave(descricao.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Chamado</h2>

      {erro && <p>{erro}</p>}

      <div>
        <label>
          Descrição:
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </label>
      </div>

      <button type="submit">Salvar</button>
    </form>
  );
}