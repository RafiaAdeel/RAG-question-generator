import os
from groq import Groq
from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def process_pdf(file_path: str):
    loader = PyMuPDFLoader(file_path)
    documents = loader.load()

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )
    chunks = splitter.split_documents(documents)

    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vector_store = FAISS.from_documents(chunks, embeddings)

    return vector_store

def generate_questions(vector_store, num_questions: int = 5, difficulty: str = "Medium"):
    retriever = vector_store.as_retriever(search_kwargs={"k": 5})
    docs = retriever.invoke("key concepts and important topics")

    context = "\n\n".join([doc.page_content for doc in docs])

    difficulty_guide = {
        "Easy": "simple recall and basic understanding questions suitable for beginners",
        "Medium": "application and comprehension questions that require understanding of concepts",
        "Hard": "analysis, evaluation and critical thinking questions for advanced learners"
    }

    prompt = f"""You are an expert educator. Based on the following notes, generate {num_questions} {difficulty.upper()} difficulty questions.

Difficulty guide: {difficulty_guide[difficulty]}

Format your response as:
Q1: [question]
Q2: [question]
...

Notes:
{context}
"""
    response = client.chat.completions.create(
       model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content