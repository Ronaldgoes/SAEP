import { Router } from "express";
import { TipoMovimentacao } from "@prisma/client";
import { prisma } from "../prisma";
import { ErroHttp } from "../middlewares/erroHandler";
import { exigirAutenticacao } from "../middlewares/auth";
import type { RequisicaoAutenticada } from "../middlewares/auth";

export const movimentacaoRouter = Router();

const TIPOS_VALIDOS = Object.values(TipoMovimentacao);

function lerId(valor: unknown, nomeCampo: string) {
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero < 1) {
    throw new ErroHttp(400, `O campo '${nomeCampo}' e invalido.`);
  }
  return numero;
}

movimentacaoRouter.use(exigirAutenticacao);

movimentacaoRouter.get("/", async (_req, res, next) => {
  try {
    const movimentacoes = await prisma.movimentacao.findMany({
      orderBy: { dataMovimento: "desc" },
      include: {
        veiculo: true,
        usuario: true,
      },
    });

    res.json(movimentacoes);
  } catch (erro) {
    next(erro);
  }
});

movimentacaoRouter.post("/", async (req, res, next) => {
  try {
    const corpo = req.body as {
      veiculoId?: unknown;
      tipo?: unknown;
      dataMovimento?: unknown;
      quantidade?: unknown;
      observacao?: unknown;
    };

    const veiculoId = lerId(corpo.veiculoId, "veiculoId");
    const tipo = typeof corpo.tipo === "string" ? corpo.tipo : "";
    const quantidade = Number(corpo.quantidade ?? 1);
    const dataMovimento = new Date(String(corpo.dataMovimento ?? ""));
    const observacao =
      typeof corpo.observacao === "string" && corpo.observacao.trim()
        ? corpo.observacao.trim()
        : null;

    if (!TIPOS_VALIDOS.includes(tipo as TipoMovimentacao)) {
      throw new ErroHttp(400, `O campo 'tipo' deve ser um de: ${TIPOS_VALIDOS.join(", ")}.`);
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
      throw new ErroHttp(400, "O campo 'quantidade' deve ser um inteiro maior que zero.");
    }

    if (Number.isNaN(dataMovimento.getTime())) {
      throw new ErroHttp(400, "O campo 'dataMovimento' e obrigatorio.");
    }

    const usuario = (req as RequisicaoAutenticada).usuarioAutenticado;
    if (!usuario) {
      throw new ErroHttp(401, "Usuario nao autenticado.");
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const veiculo = await tx.veiculo.findUnique({ where: { id: veiculoId } });

      if (!veiculo) {
        throw new ErroHttp(404, "Veiculo nao encontrado.");
      }

      if (tipo === TipoMovimentacao.SAIDA && veiculo.quantidadeDisponivel < quantidade) {
        throw new ErroHttp(400, "Nao ha veiculos suficientes para realizar a saida.");
      }

      const novaQuantidade =
        tipo === TipoMovimentacao.ENTRADA
          ? veiculo.quantidadeDisponivel + quantidade
          : veiculo.quantidadeDisponivel - quantidade;

      const veiculoAtualizado = await tx.veiculo.update({
        where: { id: veiculoId },
        data: {
          quantidadeDisponivel: novaQuantidade,
        },
      });

      const movimentacao = await tx.movimentacao.create({
        data: {
          veiculoId,
          usuarioId: usuario.id,
          tipo: tipo as TipoMovimentacao,
          dataMovimento,
          quantidade,
          observacao,
        },
        include: {
          veiculo: true,
          usuario: true,
        },
      });

      return {
        movimentacao,
        alertaEstoque:
          tipo === TipoMovimentacao.SAIDA &&
          veiculoAtualizado.quantidadeDisponivel < veiculoAtualizado.estoqueMinimo,
        saldoAtual: veiculoAtualizado.quantidadeDisponivel,
        estoqueMinimo: veiculoAtualizado.estoqueMinimo,
      };
    });

    res.status(201).json(resultado);
  } catch (erro) {
    next(erro);
  }
});
