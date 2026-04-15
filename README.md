# Classificador de Qualidade de Vinhos com IA

Este projeto é uma aplicação completa de Inteligência Artificial que classifica a qualidade de vinhos com base em suas características químicas.

A aplicação possui:

* Backend em FastAPI
* Frontend em Angular
* Modelo de Machine Learning treinado com Scikit-Learn

---

## Demonstração

O usuário preenche os dados do vinho e o sistema retorna:

* Alta Qualidade (Recomendado)
* Baixa Qualidade (Não recomendado)

---

## Tecnologias utilizadas

### Backend:

* Python
* FastAPI
* Scikit-Learn
* Pandas
* Joblib

### Frontend:

* Angular
* TypeScript
* HTML + SCSS

---

## Estrutura do Projeto

```
classificador-vinho/
├── backend/
│   ├── api.py
│   ├── modelo_vinho.pkl
│   ├── scaler.pkl
│   └── treino_modelo.py
│
├── frontend/
│   └── aplicação Angular
│
└── README.md
```

---

## Como rodar o projeto

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn pandas scikit-learn joblib
uvicorn api:app --reload
```

API:
http://127.0.0.1:8000

---

### 2. Frontend (Angular)

```bash
cd frontend
npm install
ng serve
```

App:
http://localhost:4200

---

## Integração

O frontend consome a API através do endpoint:

```
POST /prever/
```

Exemplo de retorno:

```json
{
  "qualidade": 0
}
```

---
