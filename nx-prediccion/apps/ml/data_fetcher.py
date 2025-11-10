import pandas as pd

def obtener_datos_desde_backend():
    """
    Simula la obtención de datos desde NestJS o desde los services de Angular.
    En el futuro, aquí puedes hacer requests a tu backend real.
    """

    # === Simulación actual de los datos de tus services Angular ===
    sintomas = [
        {"id_sintoma": 1, "sintoma": "Fiebre"},
        {"id_sintoma": 2, "sintoma": "Tos"},
        {"id_sintoma": 3, "sintoma": "Dolor de cabeza"},
    ]

    consultas = [
        {"id_consulta": 1, "id_sintoma": [1, 3], "id_examen": 1},
        {"id_consulta": 2, "id_sintoma": [2], "id_examen": 2},
        {"id_consulta": 3, "id_sintoma": [1, 2], "id_examen": 2},
    ]

    examenes = [
        {"id_examen": 1, "diagnt_presuntivo": "Anemia leve"},
        {"id_examen": 2, "diagnt_presuntivo": "Bronquitis"},
    ]

    resultados = [
        {"id_resultado": 1, "diagnt_definitivo": "Anemia leve controlada", "id_examen": 1},
        {"id_resultado": 2, "diagnt_definitivo": "Bronquitis leve", "id_examen": 2},
    ]

    # === Combinar datos ===
    df_consulta = pd.DataFrame(consultas)
    df_examen = pd.DataFrame(examenes)
    df_resultado = pd.DataFrame(resultados)

    df = df_consulta.merge(df_examen, on="id_examen", how="left")
    df = df.merge(df_resultado, on="id_examen", how="left")

    # === Dejar solo lo necesario para el modelo ===
    df = df[["id_consulta", "id_sintoma", "diagnt_definitivo"]]
    df.rename(columns={"diagnt_definitivo": "resultado"}, inplace=True)

    return df
