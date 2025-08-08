# TS Chat Project

## Sobre o Projeto

TS Chat Project é um fórum de dúvidas inspirado no Stack Overflow, projetado para permitir que usuários publiquem perguntas, respostas e interajam com conteúdos técnicos. O objetivo principal do projeto é unir conhecimento técnico em engenharia de software com boas práticas de arquitetura e testes, promovendo escalabilidade e organização no código.

---

## Funcionalidades

- Publicação de perguntas e respostas
- Sistema de comentários
- Votação positiva e negativa
- Controle de entidades agregadas (respostas, comentários, votos, etc.)
- Camadas bem definidas usando princípios de arquitetura limpa

---

## Arquitetura e Design

Este projeto foi desenvolvido com foco em boas práticas de engenharia de software.

### Arquitetura

- Clean Architecture (Arquitetura Limpa): separação clara entre domínio, aplicação, infraestrutura e interfaces.
- Domain-Driven Design (DDD): o domínio é o coração da aplicação. Modelado com entidades, agregados, value objects e repositórios.
- Aggregate Roots: cada entidade agregada é controlada através de uma raiz de agregação.
- Controlled Lists: utilizadas para garantir a consistência de entidades que pertencem a um agregado, como respostas dentro de uma pergunta.

### Padrões e Princípios

- SOLID Principles: foco em responsabilidade única, injeção de dependência e interfaces bem definidas.
- Factory Pattern: usado para a criação de instâncias em testes, garantindo independência e clareza na construção de objetos.
- Testes Unitários: cobertura de casos de uso com repositórios em memória e validações de regras de negócio.

---

## Testes

Os testes são construídos com foco em:

- Casos reais de uso da aplicação
- Testes isolados por camada (unitários, sem dependências externas)

---

## Tecnologias Utilizadas

- Linguagem: TypeScript
- Paradigmas: Orientação a Objetos e Programação Funcional
- Padrões: DDD, SOLID, Factory Pattern
- Ambiente: Node.js
- Testes: Vitest

---
