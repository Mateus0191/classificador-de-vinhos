from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Carregar modelo e scaler
# Certifique-se que os arquivos estão na mesma pasta que este api.py
mlp = joblib.load("modelo_vinho.pkl")
scaler = joblib.load("scaler.pkl")

class Vinho(BaseModel):
    fixed_acidity: float
    volatile_acidity: float
    citric_acid: float
    residual_sugar: float
    chlorides: float
    free_sulfur_dioxide: float
    total_sulfur_dioxide: float
    density: float
    pH: float
    sulphates: float
    alcohol: float

@app.get("/")
def root():
    return {"mensagem": "API funcionando!"}

@app.post("/prever/")
def realizar_predicao(vinho: Vinho):
    try:
        # 1. Pegue apenas os VALORES que o usuário enviou (garante a ordem correta)
        dados_usuario = [
            vinho.fixed_acidity,
            vinho.volatile_acidity,
            vinho.citric_acid,
            vinho.residual_sugar,
            vinho.chlorides,
            vinho.free_sulfur_dioxide,
            vinho.total_sulfur_dioxide,
            vinho.density,
            vinho.pH,
            vinho.sulphates,
            vinho.alcohol
        ]

        # 2. Crie o DataFrame com os nomes que o modelo espera (COM ESPAÇOS)
        # Importante: Esses nomes devem ser IDENTICOS aos usados no treino do modelo
        colunas_originais = [
            "fixed acidity", "volatile acidity", "citric acid", "residual sugar",
            "chlorides", "free sulfur dioxide", "total sulfur dioxide", "density",
            "pH", "sulphates", "alcohol"
        ]
        
        df = pd.DataFrame([dados_usuario], columns=colunas_originais)

        # 3. Escalonamento e Predição
        df_scaled = scaler.transform(df)
        pred = mlp.predict(df_scaled)

        # Retorna o resultado (usando int() para garantir que seja serializável em JSON)
        return {"qualidade": int(pred[0])}

    except Exception as e:
        # Se algo falhar, o erro aparecerá no Swagger para te ajudar a depurar
        return {"erro": str(e), "detalhes": "Verifique se o modelo/scaler esperam estas 11 colunas."}
