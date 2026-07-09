import { NextFunction, Request, Response } from "express";
import { ErroHttp } from "./erroHandler";

export type UsuarioAutenticado = {
  id: number;
  nome: string;
  email: string;
  perfil: string;
};

export type RequisicaoAutenticada = Request & {
  usuarioAutenticado?: UsuarioAutenticado;
};

function lerToken(authorization?: string): UsuarioAutenticado | null {
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  const token = authorization.slice(7).trim();
  if (!token) {
    return null;
  }

  try {
    const dados = JSON.parse(Buffer.from(token, "base64").toString("utf8"));
    if (
      typeof dados?.id !== "number" ||
      typeof dados?.nome !== "string" ||
      typeof dados?.email !== "string" ||
      typeof dados?.perfil !== "string"
    ) {
      return null;
    }

    return dados;
  } catch {
    return null;
  }
}

export function exigirAutenticacao(
  req: RequisicaoAutenticada,
  _res: Response,
  next: NextFunction
) {
  const usuario = lerToken(req.headers.authorization);

  if (!usuario) {
    next(new ErroHttp(401, "Voce precisa entrar no sistema para continuar."));
    return;
  }

  req.usuarioAutenticado = usuario;
  next();
}

export function gerarToken(usuario: UsuarioAutenticado) {
  return Buffer.from(JSON.stringify(usuario)).toString("base64");
}
