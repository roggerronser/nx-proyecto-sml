import joblib
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.ensemble import RandomForestClassifier
from data_fetcher import obtener_datos_desde_backend

def entrenar_modelo():
    # === Cargar los datos ===
    df = obtener_datos_desde_backend()
    if df.empty:
        print("⚠️ No hay datos disponibles para entrenar el modelo.")
        return None, None

    print("📊 Datos obtenidos para entrenamiento:")
    print(df)

    # === Preparar datos ===
    mlb = MultiLabelBinarizer()
    X = mlb.fit_transform(df["id_sintoma"])
    y = df["resultado"]

    # === Entrenar modelo ===
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)

    # === Guardar modelo entrenado ===
    joblib.dump(model, "modelo_veterinaria.pkl")
    joblib.dump(mlb, "mlb_sintomas.pkl")
    print("✅ Modelo entrenado y guardado con éxito.")

    return model, mlb


if __name__ == "__main__":
    entrenar_modelo()
