import { Router } from "express";
import { prisma } from "../prisma";
import { ErroHttp } from "../middlewares/erroHandler";
import { gerarToken } from "../middlewares/auth";

export const authRouter = Router();

authRouter.post("/login", async (req, res, next) => {
  try {
    const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
    const senha = typeof req.body.senha === "string" ? req.body.senha : "";

    if (!email || !senha) {
      throw new ErroHttp(400, "Informe email e senha.");
    }

    const usuario = await prisma.usuario.findUnique({ where: { email } });

    if (!usuario || usuario.senha !== senha) {
      throw new ErroHttp(401, "Usuario ou senha invalidos.");
    }

    const dadosUsuario = {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil,
    };

    res.json({
      token: gerarToken(dadosUsuario),
      usuario: dadosUsuario,
    });
  } catch (erro) {
    next(erro);
  }
});

authRouter.get("/me", async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith("Bearer ")) {
      throw new ErroHttp(401, "Token ausente.");
    }

    const token = authorization.slice(7).trim();
    const dados = JSON.parse(Buffer.from(token, "base64").toString("utf8"));

    if (typeof dados?.id !== "number") {
      throw new ErroHttp(401, "Token invalido.");
    }

    const usuario = await prisma.usuario.findUnique({ where: { id: dados.id } });
    if (!usuario) {
      throw new ErroHttp(404, "Usuario nao encontrado.");
    }

    res.json({
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil,
    });
  } catch (erro) {
    next(erro);
  }
});
