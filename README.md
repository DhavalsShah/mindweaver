# MindWeaver: The Cognitive Collision Engine

MindWeaver is a high-fidelity, full-stack application designed to accelerate the mastery of complex subjects through **Conceptual Collision** and **Feynman Sabotage**.

## 🧬 The Vertical: Cognitive Synthesis & EdTech
MindWeaver operates in the **Advanced Pedagogy** vertical. Instead of traditional rote memorization, it leverages a user's existing "Mastered Domain" as a scaffold to understand a "Target Subject." It uses the principle that we learn best by creating metaphors and structural mappings between what we know and what we are learning.

---

## 🧠 Approach & Logic

The application follows a unique three-stage cognitive progression:

### 1. The Collision Mapping
The **MindWeaver Engine** analysis structural dependencies between two seemingly unrelated domains. 
- **Logic**: It looks for isomorphic patterns. For example, if a user masters *React Native Architecture* and wants to learn *Cellular Mitosis*, the engine maps:
    - `Component Hierarchy` ↔ `Organelle Localization`
    - `State Management` ↔ `Genetic Regulation`
    - `Render Cycles` ↔ `Cell Cycle Phases`

### 2. The Feynman Sabotage (The "Test")
Once the mapping is established, the application enters a "Sabotage" state.
- **Logic**: The AI intentionally generates a **logical flaw**—a subtle but critical error in the mapping. 
- **Goal**: To prove mastery, the user must identify why the mapping is broken. If they can successfully "counter" the AI's sabotage with logic, they have moved beyond superficial understanding.

### 3. Mastery Achievement
Upon successfully defending the mapping against the AI's sabotage, the user is awarded a **Mastery Seal**, confirming that the conceptual collision has been fully synthesized into their long-term knowledge.

---

## 🛠️ How the Solution Works

### The Tech Stack
- **Frontend**: React Native (Expo Web) 
    - **UI**: A premium "Neo-Scholar" aesthetic featuring glassmorphism, responsive split-pane architecture (35/65), and dynamic SVG knowledge graphs.
- **Backend**: Node.js / Express
    - **Engine**: Google Gemini 2.5 Flash.
    - **Protocol**: Secure JSON-driven state management for conceptual mappings and sabotage evaluations.

### Key Workflows
1.  **Initialize**: User inputs their known domain and the target they wish to learn.
2.  **Compile**: The backend processes the collision and returns a set of "Active Nodes" (mappings).
3.  **Test**: The "Cognitive Stepper" moves to Level 2. The AI introduces a flaw.
4.  **Counter**: The user provides a rebuttal. The AI evaluates the counter-logic.
5.  **Achieve**: If verified, the UI transitions to a "Mastery Achieved" state with a visual seal.

---

## 🔍 Assumptions Made

1.  **Isomorphic Universality**: The system assumes that any two domains of sufficient complexity have structural overlaps that can be mapped for pedagogical purposes.
2.  **User Honesty**: The "Mastery" state assumes the user is genuinely attempting to find the logical flaw rather than bypassing the intended learning flow.
3.  **Connectivity**: The application assumes a stable connection to the Gemini API for real-time cognitive processing.
4.  **Context Density**: The engine performs better when the "Mastered Domain" is a specific technical or academic field rather than a general hobby.

---

## 🚀 Getting Started

1.  **Environment Setup**:
    - Copy `server/.env.example` to `server/.env` and add your `GEMINI_API_KEY`.
2.  **Run Backend**:
    ```bash
    cd server
    npm install
    npm start
    ```
3.  **Run Frontend**:
    ```bash
    cd client
    npm install
    npx expo start --web
    ```
