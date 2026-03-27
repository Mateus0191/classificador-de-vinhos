# treinar_modelo.py
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
import joblib

url = "https://archive.ics.uci.edu/ml/machine-learning-databases/wine-quality/winequality-red.csv"
dados = pd.read_csv(url, sep=';')

dados['qualidade_binaria'] = [1 if x >= 6 else 0 for x in dados['quality']]

X = dados.drop(['quality', 'qualidade_binaria'], axis=1)
y = dados['qualidade_binaria']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)

mlp = MLPClassifier(hidden_layer_sizes=(10, 10), max_iter=500)
mlp.fit(X_train, y_train)

joblib.dump(mlp, "modelo_vinho.pkl")
joblib.dump(scaler, "scaler.pkl")

print("Modelo treinado e salvo!")