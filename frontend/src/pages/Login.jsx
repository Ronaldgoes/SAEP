import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { salvarSessao } from "../services/sessao";

export default function Login() {
  const navegar = useNavigate();
  const [form, setForm] = useState({ email: "", senha: "" });
  const [mensagem, setMensagem] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navegar("/principal", { replace: true });
    }
  }, [navegar]);

  function handleChange(evento) {
    const { name, value } = evento.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  async function handleSubmit(evento) {
    evento.preventDefault();
    setMensagem(null);

    if (!form.email.trim() || !form.senha.trim()) {
      setMensagem({ tipo: "erro", texto: "Preencha email e senha." });
      return;
    }

    setEnviando(true);
    try {
      const { data } = await api.post("/auth/login", {
        email: form.email.trim(),
        senha: form.senha,
      });

      salvarSessao(data);
      navegar("/principal", { replace: true });
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-card">
        <p className="auth-eyebrow">Sistema de locadora</p>
        <h1>Entrar no painel</h1>
        <p className="auth-subtitle">
          Use um dos acessos do seed para navegar entre cadastro, disponibilidade e movimentacoes.
        </p>

        {mensagem && <div className={`alerta alerta--${mensagem.tipo}`}>{mensagem.texto}</div>}

        <form className="formulario formulario--empilhado" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@locadora.com"
            />
          </label>

          <label>
            Senha
            <input
              name="senha"
              type="password"
              autoComplete="current-password"
              value={form.senha}
              onChange={handleChange}
              placeholder="123456"
            />
          </label>

          <button type="submit" className="botao botao--primario botao--grande" disabled={enviando}>
            {enviando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="auth-ajuda">
          <span>Credenciais de teste:</span>
          <code>admin@locadora.com / 123456</code>
        </div>

        <Link className="link-secundario" to="/principal">
          Ir direto ao painel
        </Link>
      </section>
    </main>
  );
}
