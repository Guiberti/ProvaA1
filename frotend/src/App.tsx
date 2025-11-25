import React, { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { AlterarStatus, ChamadoApi } from "./models/chamado";
import CadastrarChamado from "./components/pages/chamado/Cadastrar";
import Listar from "./components/pages/chamado/Listar";
import AlterarChamado from "./components/pages/chamado/Alterar";
import Resolvidos from "./components/pages/chamado/Resolvidos";
import NaoResolvidos from "./components/pages/chamado/NaoResolvidos";
import axios from "axios";

function App() {
  const [chamados, setChamados] = useState<ChamadoApi[]>([]);
  const [carregando, setCarregando] = useState<boolean>(false);
  const [erro, setErro] = useState<string | null>(null);

  const baseUrl = "http://localhost:5000";
  const api = axios.create({ baseURL: baseUrl });

  async function listarChamados() {
    setCarregando(true);
    setErro(null);
    try {
      const resp = await api.get<ChamadoApi[]>(`/api/chamado/listar`, {
        validateStatus: () => true,
      });
      if (resp.status === 404) {
        setChamados([]);
      } else if (resp.status < 200 || resp.status >= 300) {
        throw new Error(`Erro ao listar: ${resp.status}`);
      } else {
        setChamados(resp.data as ChamadoApi[]);
      }
    } catch (e: any) {
      setErro(e?.message || "Erro ao carregar chamados");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    listarChamados();
  }, []);

  async function cadastrarChamado(descricao: string) {
    setErro(null);
    try {
      const resp = await api.post(`/api/chamado/cadastrar`, { descricao }, {
        validateStatus: () => true,
      });
      if (resp.status < 200 || resp.status >= 300) throw new Error(`Erro ao cadastrar: ${resp.status}`);
      await listarChamados();
    } catch (e: any) {
      setErro(e?.message || "Erro ao cadastrar chamado");
    }
  }

  async function atualizarStatus(id: string, novoStatus: "Em atendimento" | "Resolvido") {
    setErro(null);
    try {
      const payload: AlterarStatus = { status: novoStatus };
      const resp = await api.put(`/api/chamado/alterar/${id}`, payload, {
        validateStatus: () => true,
      });
      if (resp.status < 200 || resp.status >= 300) throw new Error(`Erro ao alterar status: ${resp.status}`);
      await listarChamados();
    } catch (e: any) {
      setErro(e?.message || "Erro ao alterar status");
    }
  }

  function ListaPage() {
    const navigate = useNavigate();
    return (
      <div>
        {erro && <p>{erro}</p>}
        {carregando && <p>Carregando</p>}
        <Listar
          itens={chamados}
          onEditar={(item) => navigate(`/chamado/alterar/${item.chamadoId}`)}
          onAtualizarStatus={(id, status) => atualizarStatus(id, status)}
          titulo="Lista de Chamados"
        />
      </div>
    );
  }

  function NaoResolvidosPage() {
    const navigate = useNavigate();
    return (
      <div>
        {erro && <p>{erro}</p>}
        {carregando && <p>Carregando</p>}
        <NaoResolvidos
          itens={chamados}
          onEditar={(item) => navigate(`/chamado/alterar/${item.chamadoId}`)}
          onAtualizarStatus={(id, status) => atualizarStatus(id, status)}
        />
      </div>
    );
  }

  function ResolvidosPage() {
    const navigate = useNavigate();
    return (
      <div>
        {erro && <p>{erro}</p>}
        {carregando && <p>Carregando</p>}
        <Resolvidos
          itens={chamados}
          onEditar={(item) => navigate(`/chamado/alterar/${item.chamadoId}`)}
          onAtualizarStatus={(id, status) => atualizarStatus(id, status)}
        />
      </div>
    );
  }

  function CadastrarPage() {
    const navigate = useNavigate();
    async function onSave(descricao: string) {
      await cadastrarChamado(descricao);
      navigate("/");
    }
    return <CadastrarChamado onSave={onSave} />;
  }

  function AlterarPage() {
    const navigate = useNavigate();
    const params = useParams();
    const id = params.id as string | undefined;
    const item = chamados.find(c => c.chamadoId === id);

    if (!id || !item) {
      return (
        <div>
          <p>Chamado não encontrado.</p>
          <button onClick={() => navigate("/")}>Voltar</button>
        </div>
      );
    }

    async function onSave(chamadoId: string, novoStatus: "Em atendimento" | "Resolvido") {
      await atualizarStatus(chamadoId, novoStatus);
      navigate("/");
    }

    return (
      <AlterarChamado
        item={item}
        onSave={onSave}
        onCancel={() => navigate("/")}
      />
    );
  }

  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Lista de Chamados</Link>
            </li>
            <li>
              <Link to="/chamado/cadastrar">Cadastro de Chamado</Link>
            </li>
            <li>
              <Link to="/chamado/nao-resolvidos">Não Resolvidos</Link>
            </li>
            <li>
              <Link to="/chamado/resolvidos">Resolvidos</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ListaPage />} />
          <Route path="/chamado/cadastrar" element={<CadastrarPage />} />
          <Route path="/chamado/alterar/:id" element={<AlterarPage />} />
          <Route path="/chamado/nao-resolvidos" element={<NaoResolvidosPage />} />
          <Route path="/chamado/resolvidos" element={<ResolvidosPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
