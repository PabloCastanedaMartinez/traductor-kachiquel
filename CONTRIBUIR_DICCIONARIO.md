# Guía para Estudiantes: Cómo Contribuir al Diccionario Kachiquel

¡Bienvenidos estudiantes! Esta rama está dedicada especialmente para que puedan contribuir ampliando el diccionario español-kachiquel.

## 🎯 Objetivo

Ayudar a preservar y expandir el idioma maya Kachiquel agregando nuevas palabras, frases y expresiones al diccionario digital.

## 📋 Instrucciones para Contribuir

### Paso 1: Entender la Estructura del Diccionario

El archivo `diccionario.json` tiene esta estructura:

```json
{
  "metadata": {
    "version": "2.0.0",
    "total_entradas": 17,
    "total_palabras": 5,
    "total_frases": 12,
    "ultima_actualizacion": "19-08-2025"
  },
  "traducciones": [
    {
      "espanol": "palabra en español",
      "kachiquel": "palabra en kachiquel",
      "categoria": "tipo de palabra",
      "ejemplo": "ejemplo de uso"
    }
  ]
}
```

### Paso 2: Categorías Disponibles

- **sustantivo**: Nombres de personas, lugares, cosas
- **adjetivo**: Palabras que describen características
- **verbo**: Acciones
- **frase_saludo**: Saludos y despedidas
- **frase_cortesia**: Expresiones de cortesía
- **frase_accion**: Frases de acciones cotidianas
- **frase_pregunta**: Preguntas comunes
- **numero**: Números
- **color**: Colores
- **familia**: Términos familiares
- **tiempo**: Expresiones de tiempo
- **lugar**: Lugares y ubicaciones

### Paso 3: Cómo Agregar una Nueva Entrada

1. **Abrir el archivo**: `diccionario.json`
2. **Ir a la sección traducciones**: Buscar `"traducciones": [`
3. **Encontrar el final de la lista**: Buscar la última entrada antes de `]`
4. **Agregar una coma**: Si la última entrada no tiene coma, agregarla
5. **Agregar la nueva entrada**:

```json
,
{
  "espanol": "tu palabra en español",
  "kachiquel": "traducción en kachiquel",
  "categoria": "categoría apropiada",
  "ejemplo": "ejemplo de uso en contexto"
}
```

6. **Actualizar metadata**: Incrementar `total_entradas` y actualizar `ultima_actualizacion`

### Paso 4: Ejemplo Práctico

Si quieres agregar la palabra "perro":

```json
,
{
  "espanol": "perro",
  "kachiquel": "tz'i'",
  "categoria": "sustantivo",
  "ejemplo": "El perro ladra - Ri tz'i' kuchäp"
}
```

## ✅ Lista de Verificación

Antes de enviar tu contribución, verifica:

- [ ] La palabra/frase no existe ya en el diccionario
- [ ] La traducción es correcta
- [ ] La categoría es apropiada
- [ ] El ejemplo es útil y correcto
- [ ] La sintaxis JSON es válida (comas, comillas, etc.)
- [ ] Se actualizó el número total de entradas
- [ ] Se actualizó la fecha de última actualización

## 🚨 Reglas Importantes

1. **Una contribución por commit**: Agrega una palabra/frase por vez
2. **Verificar ortografía**: Tanto en español como en kachiquel
3. **Respetar la cultura**: Asegurarse de que las traducciones sean culturalmente apropiadas
4. **Consultar fuentes**: Verificar con hablantes nativos cuando sea posible
5. **Mantener formato**: Seguir exactamente la estructura JSON

## 📚 Recursos Útiles

- Consultar con maestros de kachiquel
- Diccionarios existentes de idiomas mayas
- Comunidades de hablantes nativos
- Academia de Lenguas Mayas de Guatemala

## 🤝 Proceso de Revisión

Tus contribuciones serán revisadas por:
1. Verificación técnica (formato JSON)
2. Verificación lingüística (corrección de traducciones)
3. Aprobación e integración a la rama principal

## 💡 Ideas para Contribuir

### Palabras Básicas Faltantes
- Animales domésticos
- Partes del cuerpo
- Alimentos tradicionales
- Herramientas de trabajo
- Fenómenos naturales

### Frases Útiles
- Expresiones en el mercado
- Conversaciones familiares
- Instrucciones escolares
- Emergencias básicas

¡Gracias por contribuir a la preservación del idioma Kachiquel! 🌟

---

**Contacto**: Si tienes dudas, consulta con tu instructor o abre un issue en el repositorio.