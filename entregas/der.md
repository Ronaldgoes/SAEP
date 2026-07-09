# Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    USUARIO ||--o{ LOCACAO : registra
    USUARIO ||--o{ MOVIMENTACAO : executa
    CLIENTE ||--o{ LOCACAO : realiza
    VEICULO ||--o{ LOCACAO : participa
    VEICULO ||--o{ MOVIMENTACAO : sofre

    USUARIO {
      int id PK
      string nome
      string email
      string senha
      string perfil
    }

    CLIENTE {
      int id PK
      string nome
      string cpf
      string telefone
      string email
      string cnh
    }

    VEICULO {
      int id PK
      string modelo
      string marca
      string cor
      string tipo
      int capacidade
      decimal valorLocacao
      int quantidadeDisponivel
      int estoqueMinimo
    }

    LOCACAO {
      int id PK
      int clienteId FK
      int veiculoId FK
      int usuarioId FK
      datetime dataSaida
      datetime dataRetorno
      decimal valorTotal
      string status
    }

    MOVIMENTACAO {
      int id PK
      int veiculoId FK
      int usuarioId FK
      string tipo
      datetime dataMovimento
      int quantidade
      string observacao
    }
```
