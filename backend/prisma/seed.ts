import { PrismaClient, TipoMovimentacao, TipoVeiculo } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.movimentacao.deleteMany();
  await prisma.locacao.deleteMany();
  await prisma.cliente.deleteMany();
  await prisma.veiculo.deleteMany();
  await prisma.usuario.deleteMany();

  const admin = await prisma.usuario.create({
    data: {
      nome: "Administrador",
      email: "admin@locadora.com",
      senha: "123456",
      perfil: "ADMIN",
    },
  });

  const maria = await prisma.usuario.create({
    data: {
      nome: "Maria Souza",
      email: "maria@locadora.com",
      senha: "maria123",
      perfil: "OPERADOR",
    },
  });

  const joao = await prisma.usuario.create({
    data: {
      nome: "Joao Pereira",
      email: "joao@locadora.com",
      senha: "joao123",
      perfil: "OPERADOR",
    },
  });

  const onix = await prisma.veiculo.create({
    data: {
      modelo: "Onix",
      marca: "Chevrolet",
      cor: "Prata",
      tipo: TipoVeiculo.PASSEIO,
      capacidade: 5,
      valorLocacao: 150,
      quantidadeDisponivel: 8,
      estoqueMinimo: 3,
    },
  });

  const gol = await prisma.veiculo.create({
    data: {
      modelo: "Gol",
      marca: "Volkswagen",
      cor: "Branco",
      tipo: TipoVeiculo.PASSEIO,
      capacidade: 5,
      valorLocacao: 130.5,
      quantidadeDisponivel: 5,
      estoqueMinimo: 2,
    },
  });

  const hilux = await prisma.veiculo.create({
    data: {
      modelo: "Hilux",
      marca: "Toyota",
      cor: "Preto",
      tipo: TipoVeiculo.UTILITARIO,
      capacidade: 5,
      valorLocacao: 320,
      quantidadeDisponivel: 3,
      estoqueMinimo: 2,
    },
  });

  const strada = await prisma.veiculo.create({
    data: {
      modelo: "Strada",
      marca: "Fiat",
      cor: "Vermelho",
      tipo: TipoVeiculo.UTILITARIO,
      capacidade: 2,
      valorLocacao: 210,
      quantidadeDisponivel: 4,
      estoqueMinimo: 2,
    },
  });

  const biz = await prisma.veiculo.create({
    data: {
      modelo: "Biz 125",
      marca: "Honda",
      cor: "Azul",
      tipo: TipoVeiculo.MOTO,
      capacidade: 2,
      valorLocacao: 70,
      quantidadeDisponivel: 10,
      estoqueMinimo: 4,
    },
  });

  const factor = await prisma.veiculo.create({
    data: {
      modelo: "Factor 150",
      marca: "Yamaha",
      cor: "Cinza",
      tipo: TipoVeiculo.MOTO,
      capacidade: 2,
      valorLocacao: 85,
      quantidadeDisponivel: 2,
      estoqueMinimo: 3,
    },
  });

  const cliente1 = await prisma.cliente.create({
    data: {
      nome: "Ana Lima",
      cpf: "11111111111",
      telefone: "(11) 99999-1111",
      email: "ana.lima@email.com",
      cnh: "CNH-1111",
    },
  });

  const cliente2 = await prisma.cliente.create({
    data: {
      nome: "Bruno Rocha",
      cpf: "22222222222",
      telefone: "(11) 99999-2222",
      email: "bruno.rocha@email.com",
      cnh: "CNH-2222",
    },
  });

  const cliente3 = await prisma.cliente.create({
    data: {
      nome: "Carla Mendes",
      cpf: "33333333333",
      telefone: "(11) 99999-3333",
      email: "carla.mendes@email.com",
      cnh: "CNH-3333",
    },
  });

  await prisma.locacao.createMany({
    data: [
      {
        clienteId: cliente1.id,
        veiculoId: onix.id,
        usuarioId: admin.id,
        dataSaida: new Date("2026-07-01T09:00:00.000Z"),
        dataRetorno: new Date("2026-07-03T09:00:00.000Z"),
        valorTotal: 300,
        status: "FINALIZADA",
      },
      {
        clienteId: cliente2.id,
        veiculoId: hilux.id,
        usuarioId: maria.id,
        dataSaida: new Date("2026-07-02T10:00:00.000Z"),
        dataRetorno: null,
        valorTotal: 640,
        status: "ATIVA",
      },
      {
        clienteId: cliente3.id,
        veiculoId: biz.id,
        usuarioId: joao.id,
        dataSaida: new Date("2026-07-04T08:30:00.000Z"),
        dataRetorno: null,
        valorTotal: 140,
        status: "ATIVA",
      },
    ],
  });

  await prisma.movimentacao.createMany({
    data: [
      {
        veiculoId: onix.id,
        usuarioId: admin.id,
        tipo: TipoMovimentacao.SAIDA,
        dataMovimento: new Date("2026-07-05T12:00:00.000Z"),
        quantidade: 1,
        observacao: "Locacao para cliente recorrente.",
      },
      {
        veiculoId: hilux.id,
        usuarioId: maria.id,
        tipo: TipoMovimentacao.ENTRADA,
        dataMovimento: new Date("2026-07-06T09:15:00.000Z"),
        quantidade: 1,
        observacao: "Retorno de locacao.",
      },
      {
        veiculoId: factor.id,
        usuarioId: joao.id,
        tipo: TipoMovimentacao.SAIDA,
        dataMovimento: new Date("2026-07-07T14:45:00.000Z"),
        quantidade: 1,
        observacao: "Saida de manutencao/locacao.",
      },
    ],
  });

  const contadores = {
    usuarios: await prisma.usuario.count(),
    veiculos: await prisma.veiculo.count(),
    clientes: await prisma.cliente.count(),
    locacoes: await prisma.locacao.count(),
    movimentacoes: await prisma.movimentacao.count(),
  };

  console.log("Seed concluido:", contadores);
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
