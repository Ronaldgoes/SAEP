export function salvarSessao({ token, usuario }) {
  localStorage.setItem("token", token);
  localStorage.setItem("usuario", JSON.stringify(usuario));
}

export function lerUsuario() {
  const bruto = localStorage.getItem("usuario");
  if (!bruto) return null;

  try {
    return JSON.parse(bruto);
  } catch {
    return null;
  }
}

export function sairDaSessao() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}
