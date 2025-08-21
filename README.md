# Traductor Español-Kachiquel

Aplicación web simple para traducir entre español y kachiquel usando un diccionario local en formato JSON.

## 🚀 Cómo usar la aplicación

1. Abre el archivo `index.html` en tu navegador web
2. Selecciona la dirección de traducción:
   - **Español → Kachiquel**: Para traducir del español al kachiquel
   - **Kachiquel → Español**: Para traducir del kachiquel al español
3. Escribe la palabra o frase en el área de texto
4. Haz clic en el botón "Traducir"
5. Ve el resultado en el área de resultados

## 📚 Cómo agregar nuevas palabras al diccionario

### Paso 1: Abrir el archivo del diccionario
1. Busca el archivo llamado `diccionario.json` en la carpeta del proyecto
2. Ábrelo con cualquier editor de texto (Notepad, Notepad++, Visual Studio Code, etc.)

### Paso 2: Entender la estructura
El diccionario tiene esta estructura:

```json
{
  "traducciones": [
    {
      "espanol": "palabra en español",
      "kachiquel": "palabra en kachiquel",
      "categoria": "tipo de palabra",
      "ejemplo": "ejemplo de uso en kachiquel"
    }
  ],
  "metadata": {
    "version": "1.0",
    "total_palabras": 5,
    "ultima_actualizacion": "2024-01-01"
  }
}
```

### Paso 3: Agregar una nueva palabra

**IMPORTANTE**: Sigue estos pasos exactamente para evitar errores:

1. **Encuentra la sección de traducciones**: Busca la línea que dice `"traducciones": [`

2. **Ve al final de la lista**: Busca la última entrada antes del corchete de cierre `]`

3. **Agrega una coma**: Si la última entrada no tiene coma al final, agrégala:
   ```json
   {
     "espanol": "última palabra",
     "kachiquel": "última traducción",
     "categoria": "tipo",
     "ejemplo": "ejemplo"
   },  ← Esta coma es importante
   ```

4. **Agrega tu nueva entrada**: Copia y pega este formato:
   ```json
   {
     "espanol": "tu palabra en español",
     "kachiquel": "tu palabra en kachiquel",
     "categoria": "sustantivo",
     "ejemplo": "ejemplo de uso en kachiquel"
   }
   ```

5. **Actualiza el contador**: Cambia el número en `"total_palabras"` sumando 1

6. **Actualiza la fecha**: Cambia `"ultima_actualizacion"` a la fecha actual

### Ejemplo completo de cómo agregar "perro" / "tz'i'"

**ANTES:**
```json
{
  "traducciones": [
    {
      "espanol": "agua",
      "kachiquel": "ya'",
      "categoria": "sustantivo",
      "ejemplo": "Ninwajo' ya'"
    }
  ],
  "metadata": {
    "version": "1.0",
    "total_palabras": 1,
    "ultima_actualizacion": "2024-01-01"
  }
}
```

**DESPUÉS:**
```json
{
  "traducciones": [
    {
      "espanol": "agua",
      "kachiquel": "ya'",
      "categoria": "sustantivo",
      "ejemplo": "Ninwajo' ya'"
    },
    {
      "espanol": "perro",
      "kachiquel": "tz'i'",
      "categoria": "sustantivo",
      "ejemplo": "Ri tz'i' nitzaq"
    }
  ],
  "metadata": {
    "version": "1.0",
    "total_palabras": 2,
    "ultima_actualizacion": "2024-01-15"
  }
}
```

## 📝 Categorías recomendadas

Usa estas categorías para organizar mejor las palabras:

- `"sustantivo"` - nombres de cosas, personas, lugares
- `"verbo"` - acciones
- `"adjetivo"` - descripciones
- `"saludo"` - saludos y despedidas
- `"numero"` - números
- `"familia"` - términos familiares
- `"tiempo"` - días, meses, estaciones
- `"color"` - colores
- `"comida"` - alimentos
- `"cuerpo"` - partes del cuerpo

## ⚠️ Errores comunes y cómo evitarlos

### Error 1: Falta de comas
**Problema**: No poner coma entre entradas
```json
// ❌ INCORRECTO
{
  "espanol": "casa",
  "kachiquel": "jay"
}
{
  "espanol": "agua",
  "kachiquel": "ya'"
}
```

```json
// ✅ CORRECTO
{
  "espanol": "casa",
  "kachiquel": "jay"
},
{
  "espanol": "agua",
  "kachiquel": "ya'"
}
```

### Error 2: Comillas incorrectas
**Problema**: Usar comillas simples en lugar de dobles
```json
// ❌ INCORRECTO
{
  'espanol': 'casa',
  'kachiquel': 'jay'
}
```

```json
// ✅ CORRECTO
{
  "espanol": "casa",
  "kachiquel": "jay"
}
```

### Error 3: Coma extra al final
**Problema**: Poner coma después de la última entrada
```json
// ❌ INCORRECTO
{
  "espanol": "agua",
  "kachiquel": "ya'"
}, ← Esta coma sobra
```

```json
// ✅ CORRECTO
{
  "espanol": "agua",
  "kachiquel": "ya'"
}
```

## 🔧 Verificar que el archivo esté correcto

1. **Guarda el archivo** después de hacer cambios
2. **Recarga la página** en tu navegador (F5)
3. **Prueba traducir** una palabra que agregaste
4. Si no funciona, revisa que:
   - Todas las comillas sean dobles (`"`)
   - Todas las entradas tengan coma excepto la última
   - No falten llaves `{` o `}`
   - No falten corchetes `[` o `]`

## 🆘 Si algo sale mal

1. **Haz una copia de seguridad** del archivo antes de editarlo
2. **Usa un validador JSON online** como jsonlint.com para verificar errores
3. **Compara con el ejemplo** proporcionado en esta guía
4. **Restaura la copia de seguridad** si es necesario y vuelve a intentar

## 📞 Estructura técnica del archivo JSON

Para usuarios más avanzados, aquí está la estructura completa:

```json
{
  "traducciones": [
    {
      "espanol": "string",
      "kachiquel": "string", 
      "categoria": "string",
      "ejemplo": "string"
    }
  ],
  "metadata": {
    "version": "string",
    "total_palabras": number,
    "ultima_actualizacion": "YYYY-MM-DD"
  }
}
```

- Todos los valores de texto deben estar entre comillas dobles
- `total_palabras` es un número sin comillas
- Las fechas deben seguir el formato YYYY-MM-DD
- Cada entrada en `traducciones` debe tener los 4 campos obligatorios