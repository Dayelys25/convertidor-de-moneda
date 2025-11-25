

# 📄 DOCUMENTACIÓN DEL PROYECTO: Conversor de Monedas Rápido

## 1. Resumen y Alcance del Proyecto

El **Conversor de Monedas Rápido** es una aplicación web simple (SPA) desarrollada con **HTML, CSS y JavaScript** básico. Su función principal es permitir al usuario convertir montos entre diferentes divisas latinoamericanas y globales, utilizando una tasa de cambio base estática.

El proyecto se enfocó en lograr una alta **usabilidad** y una **estética clara**, especialmente en la visualización del resultado de la conversión.

---

## 2. Tecnologías Utilizadas

* **HTML5:** Estructura semántica de la interfaz.
* **CSS3:** Estilización básica y mejora estética del área de resultados.
* **JavaScript (ES6):** Manejo de la lógica de conversión, gestión del estado y actualización dinámica del DOM.

---

## 3. Estructura de Archivos

| Archivo | Función | Detalles Clave |
| :--- | :--- | :--- |
| **`index.html`** | Estructura Base | Contiene los selectores (`<select>`), el campo de monto (`<input type="number">`) y el área de visualización del resultado (`div.result-area`). |
| **`style.css`** | Estilos | Define la presentación del contenedor, botones, y la estética de "tarjeta de resultado". |
| **`script.js`** | Lógica Funcional | Maneja los datos de las tasas, la fórmula de conversión, la población de selectores y todos los eventos de interacción. |

---

## 4. Lógica Funcional (`script.js`)

### 4.1. Tasas de Cambio y Datos

* Las tasas son almacenadas en el objeto **`rates`**, donde cada valor representa la cantidad de esa moneda que equivale a **1 Dólar Estadounidense (USD)**.
* Se incluye el **Bolívar Soberano (VES/Bs.)** con una tasa base de **39.50 VES por 1 USD**, ajustada a la referencia oficial del Banco Central de Venezuela (BCV) para mayor precisión.

### 4.2. Proceso de Conversión

La función central `convertCurrency()` utiliza el dólar (USD) como moneda pivote:

1.  **Conversión a USD:** El `monto` ingresado se convierte primero a su equivalente en USD:
    $$\text{Monto en USD} = \frac{\text{Monto de Origen}}{\text{Tasa de Origen}}$$

2.  **Conversión a Destino:** El monto en USD se multiplica por la tasa de la moneda de destino:
    $$\text{Monto Final} = \text{Monto en USD} \times \text{Tasa de Destino}$$

### 4.3. Interactividad y Formato

* **Ejecución Automática:** La conversión se ejecuta al hacer clic en el botón **"Convertir"** o automáticamente al cambiar el valor del monto o cualquiera de los selectores (`input` y `change` events).
* **Intercambio:** La función `swapCurrencies()` intercambia los valores de los selectores de origen y destino y actualiza el resultado.
* **Precisión:** Se aplica formato para mostrar **4 decimales** para monedas de alto valor (como VES, COP, JPY) y así asegurar la percepción de precisión en la conversión.
* **Manejo de Errores:** Se valida la entrada, mostrando un mensaje de error si el monto no es válido o es menor o igual a cero.

---

## 5. Diseño y Estética (`style.css`)

### 5.1. Diseño General

Se utilizó una paleta de colores limpia (fondo `#f4f4f9` y tonos de azul y verde) para mantener la atención en los datos y la funcionalidad.

### 5.2. Área de Resultado Mejorada

El estilo del contenedor **`.result-area`** fue modificado para mejorar su atractivo visual y claridad:

| Característica | Implementación CSS | Valor Agregado |
| :--- | :--- | :--- |
| **Fondo** | `linear-gradient` suave. | Crea profundidad, evitando el aspecto de caja plana. |
| **Sombra** | Combinación de `box-shadow` y `inset box-shadow`. | Da un efecto de "tarjeta flotante" con un sutil brillo de display incrustado. |
| **Centrado** | `display: flex; align-items: center; justify-content: center;`. | Garantiza que el texto del resultado esté perfectamente centrado vertical y horizontalmente, incluso con diferentes tamaños de texto. |
| **Feedback** | Clase `.error` opcional. | Permite cambiar visualmente el fondo a tonos rojos y el texto a rojo oscuro al mostrar un mensaje de error. |