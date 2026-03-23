import os
import faiss
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document
from langchain_community.embeddings import HuggingFaceEmbeddings

# Sample agriculture dataset based on AgroX data
documents = [
    Document(page_content="Rice (Paddy) is a major crop in Assam, particularly in Kamrup. Common diseases include Brown Spot, Blast, and Sheath Blight. High humidity and standing water increase disease risk.", metadata={"source": "Assam Crop Manual", "crop": "Rice"}),
    Document(page_content="Brown Spot in Rice is caused by Bipolaris oryzae fungus. Symptoms: brown circular lesions with yellow halos. Treatment: Foliar spray of Mancozeb (2g/L) or Carbendazim. Best sprayed in the morning when there's low wind and no rain.", metadata={"disease": "Brown Spot", "crop": "Rice"}),
    Document(page_content="Rice Blast disease shows spindle-shaped lesions. Treat with Tricyclazole (0.6g/L) spray.", metadata={"disease": "Blast", "crop": "Rice"}),
    Document(page_content="Fertilizer schedule for Rice (Loamy soil, Tillering stage - 20-40 days): Apply Urea (30kg/acre) for vegetative growth. Maintain shallow water.", metadata={"stage": "Tillering", "crop": "Rice"}),
    Document(page_content="Fertilizer schedule for Rice (Panicle Initiation stage - 45-60 days): Apply Potash (MOP 20kg/acre) to improve grain filling and disease resistance.", metadata={"stage": "Panicle", "crop": "Rice"}),
    Document(page_content="Common nutrient deficiency in Rice: Zinc deficiency shows as brown blotches on lower leaves. Solution: Spray Zinc Sulphate (0.5%).", metadata={"deficiency": "Zinc", "crop": "Rice"}),
    Document(page_content="Tomato cultivation: Early Blight is a common fungal disease causing dark concentric spots. Treat with Chlorothalonil.", metadata={"crop": "Tomato", "disease": "Early Blight"}),
]

def init_db():
    print("Initializing FAISS Vector DB...")
    # Using a small, fast local model for embeddings
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # Create the vector store
    vectorstore = FAISS.from_documents(documents, embeddings)
    
    # Save it locally
    os.makedirs("faiss_index", exist_ok=True)
    vectorstore.save_local("faiss_index")
    print("FAISS DB created and saved successfully to 'faiss_index/' directory.")

if __name__ == "__main__":
    init_db()
