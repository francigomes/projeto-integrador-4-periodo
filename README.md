# Projeto Integrador · 4º Período

**ERP Granja:** sistema web de gestão para uma granja de ovos caipiras, do galpão até a entrega.

> Esta é uma **versão de demonstração**. Todos os nomes, clientes, lotes, códigos de barras e números são **fictícios**, criados só para mostrar o funcionamento do sistema.

![Painel do sistema](docs/telas/painel.jpg)

## Sobre o projeto

Este repositório reúne o sistema desenvolvido no **Projeto Integrador do 4º período**. O desafio foi aplicar o que vimos no curso para resolver um problema real de um pequeno produtor rural.

Em uma granja de ovos caipiras, o controle do dia a dia costuma ficar espalhado em cadernos, planilhas e mensagens: quantos ovos cada lote produziu, quantas aves morreram, o que foi embalado, o que está em estoque e o que precisa ser entregue. Isso dificulta acompanhar a produção, rastrear os ovos até o cliente e cumprir as exigências sanitárias.

## Objetivo

Desenvolver um **ERP web** simples de usar, que centralize em um só lugar todas as etapas da produção:

- registrar a **coleta** dos ovos direto do galpão, pelo tablet;
- acompanhar a **postura** de cada lote e comparar com a curva esperada da linhagem;
- controlar **mortalidade, peso, vacinas e checklist de bem-estar** das aves;
- organizar o **beneficiamento** (conferência, embalagem e estoque);
- gerar **pedidos e romaneios de entrega** com a validade calculada;
- garantir a **rastreabilidade** do ovo, da coleta até o cliente;
- dar à gestão **painéis, alertas e relatórios** para tomar decisões.

## Equipe e divisão do trabalho

O projeto foi construído em conjunto por **seis grupos** da turma (A a F). Abaixo estão as partes principais e os grupos responsáveis por elas:

| Parte | Responsáveis |
|---|---|
| **Área das colaboradoras:** coleta, mortalidade e checklist pelo tablet | Grupo B |
| **Granja:** lotes, produção diária, postura, peso, vacinas e saída de ovos | Grupo A |
| **Integração com o Google Sheets:** a planilha como banco de dados, ligada pelo Google Apps Script (a ideia original do projeto) | Grupos A e C |
| **Design, demais módulos e integração geral:** identidade visual e interface, **ideia e criação do dashboard (painel) e dos alertas**, beneficiamento, pedidos e romaneio, relatórios e cadastros, além de **juntar as partes dos grupos em um único sistema** | Grupo C (grupo da Franciele) |

Os grupos D, E e F também participaram do desenvolvimento, contribuindo com outras partes do sistema.

> Nesta versão de demonstração, os dados ficam no navegador para que qualquer pessoa possa testar sem precisar de uma conta Google. Na versão original, as informações eram gravadas em uma planilha do Google Sheets.

## Funcionalidades

- **Três perfis de acesso:** administração (vê tudo), granja e beneficiamento, e colaboradoras da coleta (tela feita para tablet).
- **Lote da coleta:** as coletas do dia formam um lote que acompanha o ovo até o romaneio.
- **Granja:** produção diária, postura por lote, mortalidade e abate, peso semanal, vacinas, saída de ovos e checklist.
- **Beneficiamento:** conferência que só fecha com 100% dos ovos, baixa automática das embalagens e controle de estoque mínimo.
- **Pedidos e romaneio:** escolha dos lotes, validade automática (postura + 30 dias), impressão e baixa no estoque.
- **Painel e alertas:** pendências do dia, tarefas e o "caminho do ovo" em números.
- **Relatórios** com gráficos, impressão e registro de alterações (quem fez o quê e quando).
- **App instalável (PWA):** funciona no tablet, no celular e no computador e abre mesmo sem internet.
- **Tema claro e escuro**, layout responsivo e busca de endereço pelo CEP (ViaCEP).

## Como testar

Abra o `index.html` no navegador, ou acesse pelo GitHub Pages, e **toque em um dos logins** da tela de entrada. A senha já vem preenchida e o sistema entra direto.

| Login | Perfil | O que vê |
|---|---|---|
| `admin` | Administração | Tudo: pedidos, romaneio, cadastros, relatórios, alertas e tarefas |
| `granja` | Granja e Beneficiamento | Conferência dos ovos, peso, saída e beneficiamento |
| `coleta` | Colaboradoras | Coleta, mortalidade e checklist (tela de tablet) |

Os dados ficam só no navegador (`localStorage`). Nada é enviado para servidor nenhum.

## Opções de demonstração

O sistema tem **4 jeitos de começar**, para mostrar desde a implantação do zero até a granja já funcionando há um mês:

| Opção | O que vem | Bom para mostrar |
|---|---|---|
| **Zerada** | Só os 3 logins, sem nenhum cadastro | Como é implantar o sistema do zero |
| **Só os cadastros** *(começo padrão)* | 24 lotes de aves, linhagens, 4 produtos e 5 clientes, sem nenhum lançamento | Fazer o fluxo completo à mão: coleta → conferência → beneficiamento → pedido → romaneio |
| **1 semana de demonstração** | Cadastros + 7 dias de coletas, conferências, beneficiamento, pedidos e checklists | O dia a dia, com painel e alertas já preenchidos |
| **1 mês de demonstração** | Cadastros + 30 dias de tudo isso | Gráficos, relatórios e indicadores com bastante histórico |

### Onde trocar

1. Entre com o login **`admin`**.
2. No topo da tela, clique no selo **Demonstração · recomeçar**.
3. Escolha uma das 4 opções e confirme.

![Janela para recomeçar a demonstração](docs/telas/recomecar.jpg)

### Como funciona

- Ao escolher uma opção, **tudo o que foi lançado até então é apagado** e os dados são gerados de novo. As senhas voltam para `demo123` e o sistema volta para a tela de entrada.
- Os lançamentos de exemplo são criados por um gerador (`js/demo-dados.js`) com **datas que terminam no dia de hoje**. Assim a demonstração sempre parece atual, não importa quando for aberta.
- O dia de hoje fica **pela metade de propósito**: algumas coletas ainda sem conferir, checklists pendentes, um lote com peso atrasado e um alerta urgente. Isso faz o painel e os alertas mostrarem como o sistema avisa o que falta fazer.
- Tudo fica guardado **só no navegador de quem está testando**. Cada pessoa tem a sua própria demonstração, e o que uma faz não aparece para a outra. Para começar de novo, basta usar o **Demonstração · recomeçar**.
- Na primeira vez que o sistema é aberto em um navegador, ele começa em **Só os cadastros**.

## Telas

| Entrada | Área das colaboradoras (tablet) |
|---|---|
| ![Tela de entrada](docs/telas/entrada.jpg) | ![Área das colaboradoras](docs/telas/colaboradoras-tablet.jpg) |

| Produção diária | Pedidos | Relatórios |
|---|---|---|
| ![Produção diária](docs/telas/producao-diaria.jpg) | ![Pedidos](docs/telas/pedidos.jpg) | ![Relatórios](docs/telas/relatorios.jpg) |

## Tecnologias

- **HTML, CSS e JavaScript puro**, sem framework, com um arquivo por tela.
- **PWA:** manifest e service worker para funcionar offline.
- **localStorage** como banco de dados da demonstração, com uma camada de dados (`js/api.js`) separada das telas.
- **Regras do negócio centralizadas** em `js/dominio.js`: curvas de postura, validade, conferência, permissões por perfil.

## Organização das pastas

```
├── index.html              → entrada (login)
├── sistema.html            → sistema da gestão
├── colaboradora.html       → área das colaboradoras (tablet)
├── manifest.webmanifest    → app instalável (PWA)
├── sw.js                   → funciona sem internet
├── css/style.css           → tema claro e escuro, layout e componentes
├── js/
│   ├── config.js           → nome da empresa e tempo de sessão
│   ├── dominio.js          → tabelas, campos e regras do negócio
│   ├── demo-dados.js       → gerador dos dados fictícios
│   ├── api.js              → camada de dados (login, leitura e gravação)
│   ├── comum.js            → tabela, gráfico, código de barras, impressão
│   ├── entrada.js · sistema.js · colaboradora.js
│   └── telas/              → uma tela por arquivo
├── img/                    → ícone e logo
└── docs/telas/             → imagens deste README
```

## Autoria

Projeto Integrador do 4º período, desenvolvido em equipe (veja **Equipe e divisão do trabalho**). Design, módulos de gestão e integração das partes em um único sistema: **Grupo C**, do qual faço parte (Franciele).
