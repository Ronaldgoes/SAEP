import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { lerUsuario } from "../services/sessao";

const FORM_VAZIO = {
  veiculoId: "",
  tipo: "SAIDA",
  dataMovimento: new Date().toISOString().slice(0, 10),
  quantidade: "1",
  observacao: "",
};

function formatarData(valor) {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(valor));
}

export default function Disponibilidade() {
  const usuario = lerUsuario();
  const [veiculos, setVeiculos] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  async function carregarDados() {
    setCarregando(true);
    try {
      const [veiculosResposta, movimentacoesResposta] = await Promise.all([
        api.get("/veiculos/disponibilidade"),
        api.get("/movimentacoes"),
      ]);

      setVeiculos(veiculosResposta.data);
      setMovimentacoes(movimentacoesResposta.data);
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function handleChange(evento) {
    const { name, value } = evento.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  async function handleSubmit(evento) {
    evento.preventDefault();
    setMensagem(null);

    if (!form.veiculoId) {
      setMensagem({ tipo: "erro", texto: "Selecione um veiculo." });
      return;
    }

    if (!form.dataMovimento) {
      setMensagem({ tipo: "erro", texto: "Informe a data da movimentacao." });
      return;
    }

    setSalvando(true);
    try {
      const { data } = await api.post("/movimentacoes", {
        veiculoId: Number(form.veiculoId),
        tipo: form.tipo,
        dataMovimento: new Date(`${form.dataMovimento}T12:00:00.000Z`).toISOString(),
        quantidade: Number(form.quantidade),
        observacao: form.observacao,
      });

      setMensagem({
        tipo: data.alertaEstoque ? "erro" : "sucesso",
        texto: data.alertaEstoque
          ? "Movimentacao registrada. O estoque ficou abaixo do minimo configurado."
          : "Movimentacao registrada com sucesso.",
      });

      setForm(FORM_VAZIO);
      await carregarDados();
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main className="container">
      <header className="hero">
        <div>
          <p className="auth-eyebrow">Disponibilidade</p>
          <h1>Controle de estoque e movimentacoes</h1>
          <p className="auth-subtitle">
            {usuario?.nome ? `Operador logado: ${usuario.nome}` : "Acompanhe as entradas, saidas e alertas."}
          </p>
        </div>
        <div className="hero-acoes">
          <Link className="botao" to="/principal">
            Voltar ao painel
          </Link>
          <Link className="botao" to="/veiculos">
            Cadastro de veiculos
          </Link>
        </div>
      </header>

      {mensagem && <div className={`alerta alerta--${mensagem.tipo}`}>{mensagem.texto}</div>}

      <section className="cartao">
        <h2>Nova movimentacao</h2>
        <form className="formulario formulario--empilhado" onSubmit={handleSubmit}>
          <label>
            Veiculo
            <select name="veiculoId" value={form.veiculoId} onChange={handleChange}>
              <option value="">Selecione...</option>
              {veiculos.map((veiculo) => (
                <option key={veiculo.id} value={veiculo.id}>
                  {veiculo.modelo} - {veiculo.marca} ({veiculo.quantidadeDisponivel} disponiveis)
                </option>
              ))}
            </select>
          </label>

          <div className="linha-dupla">
            <label>
              Tipo de movimentacao
              <select name="tipo" value={form.tipo} onChange={handleChange}>
                <option value="SAIDA">Saida</option>
                <option value="ENTRADA">Entrada</option>
              </select>
            </label>

            <label>
              Data da movimentacao
              <input name="dataMovimento" type="date" value={form.dataMovimento} onChange={handleChange} />
            </label>
          </div>

          <div className="linha-dupla">
            <label>
              Quantidade
              <input
                name="quantidade"
                type="number"
                min="1"
                value={form.quantidade}
                onChange={handleChange}
              />
            </label>

            <label>
              Observacao
              <input
                name="observacao"
                value={form.observacao}
                onChange={handleChange}
                placeholder="Opcional"
              />
            </label>
          </div>

          <button type="submit" className="botao botao--primario botao--grande" disabled={salvando}>
            {salvando ? "Salvando..." : "Registrar movimentacao"}
          </button>
        </form>
      </section>

      <section className="grid-dois">
        <article className="cartao">
          <h2>Veiculos em ordem alfabetica</h2>
          {carregando ? (
            <p>Carregando...</p>
          ) : (
            <div className="tabela-wrapper">
              <table className="tabela">
                <thead>
                  <tr>
                    <th>Modelo</th>
                    <th>Marca</th>
                    <th>Tipo</th>
                    <th>Disponivel</th>
                    <th>Minimo</th>
                  </tr>
                </thead>
                <tbody>
                  {veiculos.map((veiculo) => {
                    const alerta = veiculo.quantidadeDisponivel < veiculo.estoqueMinimo;
                    return (
                      <tr key={veiculo.id} className={alerta ? "linha-alerta" : ""}>
                        <td>{veiculo.modelo}</td>
                        <td>{veiculo.marca}</td>
                        <td>{veiculo.tipo}</td>
                        <td>{veiculo.quantidadeDisponivel}</td>
                        <td>{veiculo.estoqueMinimo}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </article>

        <article className="cartao">
          <h2>Historico recente</h2>
          {carregando ? (
            <p>Carregando...</p>
          ) : movimentacoes.length === 0 ? (
            <p>Nenhuma movimentacao cadastrada.</p>
          ) : (
            <div className="lista-historico">
              {movimentacoes.map((movimentacao) => (
                <div key={movimentacao.id} className="item-historico">
                  <strong>
                    {movimentacao.tipo} - {movimentacao.veiculo.modelo}
                  </strong>
                  <span>
                    {formatarData(movimentacao.dataMovimento)} | {movimentacao.quantidade} unidade(s)
                  </span>
                  <small>
                    Responsavel: {movimentacao.usuario.nome}
                    {movimentacao.observacao ? ` | ${movimentacao.observacao}` : ""}
                  </small>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>
    </main>
  );
}
