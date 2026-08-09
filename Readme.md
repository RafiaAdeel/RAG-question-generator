# RAG Question Generator

An AI-powered application that generates custom questions from any PDF document using Retrieval-Augmented Generation (RAG). Users upload a PDF, choose how many questions they want, and select a difficulty level — the system generates questions grounded in the document's actual content.

## Features

- **PDF Upload** — Users can upload any PDF document as the source material.
- **Customizable Question Count** — Choose exactly how many questions to generate.
- **Difficulty Levels** — Generate questions at varying difficulty levels to suit different use cases such as study preparation, quizzing, and assessments.
- **RAG Pipeline** — Retrieval-Augmented Generation grounds generated questions in the actual content of the uploaded document, helping reduce hallucination.

## How It Works

1. The uploaded PDF is split into chunks using **LangChain**.
2. Each chunk is converted into vector embeddings using **HuggingFace**.
3. **FAISS** performs similarity search to retrieve the most relevant chunks.
4. **LLaMA 3**, served through **Groq**, generates questions based on the retrieved context.

## Tech Stack

### AI / ML

- LangChain
- HuggingFace Embeddings
- FAISS
- LLaMA 3
- Groq

### Backend

- FastAPI
- Python

### Frontend

- React
- Vite

## Project Structure

```text
RAG-question-generator/
├── backend/
│   ├── main.py
│   └── rag_pipeline.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
