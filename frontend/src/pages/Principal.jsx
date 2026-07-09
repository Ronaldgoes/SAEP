import { Link, useNavigate } from "react-router-dom";
import { lerUsuario, sairDaSessao } from "../services/sessao";

export default function Principal() {
  const navegar = useNavigate();
  const usuario = lerUsuario();

  function handleLogout() {
    sairDaSessao();
    navegar("/login", { replace: true });
  }

  return (
    <main className="container">
      <header className="hero painel-hero">
        <div>
          <p className="auth-eyebrow">Painel principal</p>
          <h1>Bem-vindo, {usuario?.nome ?? "usuario"}</h1>
          <p className="auth-subtitle">
            Aqui voce acessa o cadastro de veiculos, a disponibilidade e as movimentacoes.
          </p>
        </div>
        <button type="button" className="botao botao--perigo" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <section className="grid-acoes">
        <article className="cartao cartao--acao">
          <h2>Cadastro de Veiculos</h2>
          <p>Inclua, edite, busque e remova veiculos com validacao de dados.</p>
          <Link className="botao botao--primario" to="/veiculos">
            Abrir cadastro
          </Link>
        </article>

        <article className="cartao cartao--acao">
          <h2>Disponibilidade</h2>
          <p>Registre entrada e saida, acompanhe o estoque minimo e veja o historico.</p>
          <Link className="botao botao--primario" to="/disponibilidade">
            Abrir disponibilidade
          </Link>
        </article>
      </section>
    </main>
  );
}
