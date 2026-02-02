# 🚀 MyRanking: Gamified Curation & Personal Rankings

![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Web-lightgrey)
![Architecture](https://img.shields.io/badge/architecture-MVVM-green)
![Database](https://img.shields.io/badge/database-SwiftData-blue)
![AI-Powered](https://img.shields.io/badge/AI--Orchestrated-Gemini%20%7C%20Antigravity-orange)

## 📌 Visão Geral

O **MyRanking** é uma plataforma de curadoria e rankings personalizados de alta fidelidade. Ele permite que os usuários criem listas com métricas totalmente customizáveis (ex: Batatas Fritas, Gins, Filmes), gerenciem sua privacidade e compartilhem conquistas em redes sociais.

O grande diferencial deste projeto é a sua **metodologia de construção**. Ele não foi apenas programado; ele foi **orquestrado através de agentes de IA avançados**, demonstrando como a colaboração entre humanos e IA pode acelerar o ciclo de vida de desenvolvimento (SDLC) mantendo uma arquitetura de software impecável.

---

## 🛠️ Stack Tecnológica & Fluxo de IA

### Desenvolvimento Mobile & Web
* **Mobile Framework:** React Native (iOS Focused) utilizando arquitetura **MVVM**.
* **Native Engine:** Integração direta com **SwiftData (Core Data)** para persistência de dados local de alta performance.
* **Auth & Security:** Implementação de **Sign-In with Apple**, Google e Meta (Instagram) via **iOS Keychain Services**.
* **Social Integration:** Conectividade direta com a **Meta Graph API** para postagens nativas no Instagram Stories.

### Orquestração de Agentes de IA
Este projeto serviu como um laboratório de engenharia de prompt e automação:
* **Antigravity:** Utilizado para o scaffolding estrutural e gerenciamento de estado global (AuthContext).
* **Gemini 3 Flash:** Atuou como o arquiteto de lógica, definindo os modelos de dados e resolvendo desafios complexos de UI/UX.
* **Prompt Engineering:** Aplicação de prompts técnicos rigorosos para garantir padrões de design da Apple (HIG) e eliminar inconsistências visuais (como transparências indesejadas em menus).

---

## ✨ Funcionalidades Principais

* **Dynamic Metric Engine:** Criação de rankings com até 20 métricas personalizadas (estrelas 1-5).
* **Gamificação Progressiva:** Sistema de XP, níveis e "Mystery Cards" (conteúdo bloqueado para incentivar o engajamento).
* **Smart Privacy Toggle:** Alternância instantânea entre modos Público e Privado com persistência nativa.
* **Share Card System:** Geração automática de imagens 9:16 para redes sociais com o Top 3 do ranking.
* **Solid UI Design:** Menu de usuário robusto e opaco, seguindo rigorosamente as diretrizes de contraste e usabilidade da Apple.

---

## 📐 Arquitetura MVVM (Model-View-ViewModel)

Para garantir escalabilidade e performance (120Hz ProMotion no iOS), o projeto utiliza:
* **Model:** SwiftData Schemas com relacionamentos um-para-muitos (Ranking -> Items).
* **ViewModel:** Camada de lógica pura para cálculos de média ponderada, progresso de XP e sincronização de dados.
* **View:** Componentes React Native otimizados com **Haptic Feedback (
