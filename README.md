
# PromptForge: Your Personal AI Prompt Engineering Studio

PromptForge is an interactive, client-side application that empowers you to craft, enhance, organize, and test world-class AI prompts. It acts as your expert partner, guiding you from a simple idea to a highly-optimized prompt ready to be used with powerful generative AI models like Google Gemini or adapted for specialized platforms like OpenArt.

## The Creative Partnership: You & PromptForge

PromptForge is built on a collaborative philosophy. Your role is to be the creative visionary, while PromptForge acts as your technical prompt engineer, handling the complex work of structuring your ideas into instructions the AI can understand perfectly.

*   **You Provide:** The creative vision, the core idea, the subject matter expertise, and the desired outcome.
*   **PromptForge Handles:** The structural integrity, the clarity, the inclusion of detail, the formatting, and the iterative refinement to turn your vision into an effective, machine-readable prompt.

You don't need to be a prompt engineering expert to start. You just need an idea.

---

## Core Features & User Interaction

PromptForge is organized into a suite of powerful, purpose-built tools to support the entire prompt lifecycle.

### 1. The Interactive Prompt Builder (The "Q&A Flow")

This is where new ideas take shape. Instead of facing a blank canvas, the Builder engages you in a focused, step-by-step dialogue to deconstruct your goal into its essential components.

*   **User's Role:** Idea Provider & Strategist.
*   **What You Need to Prepare:** A basic concept for your prompt's goal (e.g., "summarize a news article," "write a marketing email").
*   **How it Works:** The tool asks one question at a time about the task, audience, tone, and format. Your answers populate a live summary, which the tool uses to construct a foundational prompt.
*   **Specialized Scenarios:** For targeted tasks like creating a **Character Vlog**, the builder can switch to a specific question set and use strict, OpenArt-optimized templates to generate prompts that are ready to be copied and pasted into their platform.

### 2. The Storyboard Wizard (For Video Sequences)

Designed for creators planning multi-shot video content. This tool helps you structure the prompts for an entire narrative sequence before you generate any assets.

*   **User's Role:** Scene Director & Screenwriter.
*   **What You Need to Prepare:** A concept for a scene or a shot list.
*   **How it Works:** Add a "Shot" to generate a pair of linked prompt templates: one highly detailed prompt for the still image (`Storyboard Still`) and one for the motion (`Animate Line`). You can build out your entire storyboard, refining the descriptive language for each shot in one organized space.

### 3. The AI-Powered Prompt Editor (The "Workshop")

The Editor is where you refine and perfect your prompts. It's a rich text environment supercharged with AI-powered actions.

*   **User's Role:** Editor & Refiner.
*   **Key Features:**
    *   **AI Actions:** Use Gemini to **Improve** clarity, **Shorten** for conciseness, **Expand** on details, **Change Tone**, or automatically **Add Examples** (few-shot prompting).
    *   **Auto-Saving:** Your work is saved automatically moments after you stop typing.
    *   **Tagging:** Organize your work with comma-separated tags for easy filtering.
    *   **History:** Full Undo/Redo support lets you experiment without fear.

### 4. The Prompt Tester (The "Lab")

Validate your prompt's effectiveness before putting it into production. The Tester runs your prompt against the Gemini model with sample data you provide.

*   **User's Role:** Quality Assurance.
*   **How it Works:** Select a prompt, provide background context and a test question, and run the test. You'll see the raw output side-by-side with a formatted view (which automatically pretty-prints JSON). This is crucial for verifying prompts that generate structured data.

### 5. The Prompt Library (Your "Arsenal")

Your personal, searchable database of every prompt you've ever crafted.

*   **User's Role:** Librarian.
*   **Key Features:**
    *   **Search & Filter:** Instantly find prompts by keyword or by clicking on tags.
    *   **Full Management:** Edit, Test, Duplicate, or Delete any prompt with a single click.
    *   **Portability:** Export your entire library to a JSON file for backup or sharing, and import libraries from others.

---

## Who Should Use PromptForge?

✅ **Content Creators & Marketers** (Input: Creative concepts → Get: Perfectly crafted prompts for blogs, scripts, or social media campaigns)

✅ **Developers & AI Enthusiasts** (Input: A technical goal → Get: Optimized prompts for code generation, data extraction, or function calling)

✅ **Educators & Trainers** (Input: A lesson topic → Get: Clear prompts for generating quizzes, explainers, and educational content)

✅ **Users of Generative Platforms (like OpenArt)** (Input: A story idea → Get: A set of highly detailed, platform-ready prompts to generate consistent characters and scenes)

---

## Getting Started

PromptForge is a fully client-side application that runs in your browser. All your data is stored locally using `localStorage`.

### Technical Stack
*   React 18 with TypeScript
*   Vite for development
*   Tailwind CSS for styling
*   Google Gemini API (`@google/genai`) for all AI-powered features

### Running Locally
1.  **API Key:** The application requires a Google Gemini API key. It is designed to be set as an environment variable named `API_KEY`.
2.  **Installation:**
    ```bash
    # (Assuming Node.js and npm are installed)
    npm install
    ```
3.  **Execution:**
    ```bash
    npm run dev
    ```
The application will be available at the local address provided by Vite.
