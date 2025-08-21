// Traductor Español-Kachiquel
// Variables globales
let diccionario = null;
let direccionTraduccion = 'es-kaq';

// Elementos del DOM
const elementos = {
    direccionSelect: null,
    inputText: null,
    translateBtn: null,
    clearBtn: null,
    resultDiv: null,
    inputLabel: null,
    outputLabel: null,
    dictionaryCount: null,
    searchStatus: null
};

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    inicializarElementos();
    cargarDiccionario();
    configurarEventListeners();
});

// Función para inicializar referencias a elementos del DOM
function inicializarElementos() {
    elementos.direccionSelect = document.getElementById('translation-direction');
    elementos.inputText = document.getElementById('input-text');
    elementos.translateBtn = document.getElementById('translate-btn');
    elementos.clearBtn = document.getElementById('clear-btn');
    elementos.resultDiv = document.getElementById('translation-result');
    elementos.inputLabel = document.getElementById('input-label');
    elementos.outputLabel = document.getElementById('output-label');
    elementos.dictionaryCount = document.getElementById('dictionary-count');
    elementos.searchStatus = document.getElementById('search-status');
}

// Función para cargar el diccionario desde el archivo JSON
async function cargarDiccionario() {
    try {
        mostrarEstadoCarga('Cargando diccionario...');
        const response = await fetch('diccionario.json');
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        diccionario = data;
        
        // Actualizar contador de entradas
        if (elementos.dictionaryCount && diccionario.metadata) {
            elementos.dictionaryCount.textContent = diccionario.metadata.total_entradas || diccionario.traducciones.length;
        }
        
        mostrarEstadoCarga('Diccionario cargado correctamente');
        
        // Limpiar mensaje después de 2 segundos
        setTimeout(() => {
            if (elementos.searchStatus) {
                elementos.searchStatus.textContent = '';
            }
        }, 2000);
        
    } catch (error) {
        console.error('Error al cargar el diccionario:', error);
        mostrarEstadoCarga('Error al cargar el diccionario. Verifique que el archivo diccionario.json existe.');
        
        // Crear diccionario vacío como fallback
        diccionario = {
            metadata: {
                version: '1.0.0',
                total_palabras: 0,
                ultima_actualizacion: new Date().toISOString().split('T')[0]
            },
            traducciones: []
        };
    }
}

// Función para configurar event listeners
function configurarEventListeners() {
    // Cambio de dirección de traducción
    if (elementos.direccionSelect) {
        elementos.direccionSelect.addEventListener('change', function() {
            direccionTraduccion = this.value;
            actualizarEtiquetas();
            limpiarResultados();
        });
    }
    
    // Botón de traducir
    if (elementos.translateBtn) {
        elementos.translateBtn.addEventListener('click', realizarTraduccion);
    }
    
    // Botón de limpiar
    if (elementos.clearBtn) {
        elementos.clearBtn.addEventListener('click', limpiarTodo);
    }
    
    // Enter en el textarea para traducir
    if (elementos.inputText) {
        elementos.inputText.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                realizarTraduccion();
            }
        });
        
        // Limpiar resultados cuando se modifica el texto
        elementos.inputText.addEventListener('input', function() {
            if (elementos.resultDiv && elementos.resultDiv.innerHTML !== '<p class="placeholder-text">La traducción aparecerá aquí...</p>') {
                limpiarResultados();
            }
        });
    }
}

// Función para actualizar las etiquetas según la dirección
function actualizarEtiquetas() {
    if (!elementos.inputLabel || !elementos.outputLabel) return;
    
    if (direccionTraduccion === 'es-kaq') {
        elementos.inputLabel.textContent = 'Texto en español:';
        elementos.outputLabel.textContent = 'Traducción en kachiquel:';
        if (elementos.inputText) {
            elementos.inputText.placeholder = 'Escribe aquí el texto en español...';
        }
    } else {
        elementos.inputLabel.textContent = 'Texto en kachiquel:';
        elementos.outputLabel.textContent = 'Traducción en español:';
        if (elementos.inputText) {
            elementos.inputText.placeholder = 'Escribe aquí el texto en kachiquel...';
        }
    }
}

// Función principal de traducción
function realizarTraduccion() {
    if (!elementos.inputText || !elementos.resultDiv) return;
    
    const textoEntrada = elementos.inputText.value.trim();
    
    if (!textoEntrada) {
        mostrarError('Por favor, ingresa un texto para traducir.');
        return;
    }
    
    if (!diccionario || !diccionario.traducciones) {
        mostrarError('El diccionario no está disponible. Por favor, recarga la página.');
        return;
    }
    
    // Mostrar estado de carga
    mostrarCargando();
    
    // Simular un pequeño delay para mejor UX
    setTimeout(() => {
        const resultado = traducirTexto(textoEntrada);
        mostrarResultado(resultado);
    }, 300);
}

// Función para traducir texto
function traducirTexto(texto) {
    // Primero intentar buscar frase completa
    const fraseCompleta = buscarFraseCompleta(texto);
    
    if (fraseCompleta) {
        return {
            textoOriginal: texto,
            traduccionCompleta: fraseCompleta.traduccion,
            coincidenciasExactas: [{
                original: texto,
                traduccion: fraseCompleta.traduccion,
                tipo: 'frase_completa',
                categoria: fraseCompleta.categoria,
                ejemplo: fraseCompleta.ejemplo
            }],
            coincidenciasParciales: [],
            palabrasNoEncontradas: 0,
            tipoTraduccion: 'frase_completa'
        };
    }
    
    // Si no se encuentra frase completa, proceder con traducción palabra por palabra
    const palabras = normalizarTexto(texto).split(/\s+/);
    const traducciones = [];
    const coincidenciasExactas = [];
    const coincidenciasParciales = [];
    
    palabras.forEach(palabra => {
        if (!palabra) return;
        
        // Buscar coincidencia exacta
        const coincidenciaExacta = buscarCoincidenciaExacta(palabra);
        
        if (coincidenciaExacta) {
            traducciones.push(coincidenciaExacta.traduccion);
            coincidenciasExactas.push({
                original: palabra,
                traduccion: coincidenciaExacta.traduccion,
                ejemplo: coincidenciaExacta.ejemplo,
                categoria: coincidenciaExacta.categoria,
                tipo: 'exacta'
            });
        } else {
            // Buscar coincidencias parciales
            const parciales = buscarCoincidenciasParciales(palabra);
            
            if (parciales.length > 0) {
                coincidenciasParciales.push({
                    original: palabra,
                    sugerencias: parciales.slice(0, 3).map(sugerencia => ({
                        original: sugerencia.original,
                        traduccion: sugerencia.traduccion,
                        categoria: sugerencia.categoria,
                        ejemplo: sugerencia.ejemplo || 'Sin ejemplo disponible',
                        similitud: sugerencia.similitud
                    })), // Máximo 3 sugerencias
                    tipo: 'parcial'
                });
            }
            
            traducciones.push(`[${palabra}]`); // Marcar palabra no encontrada
        }
    });
    
    return {
        textoOriginal: texto,
        traduccionCompleta: traducciones.join(' '),
        coincidenciasExactas,
        coincidenciasParciales,
        palabrasNoEncontradas: coincidenciasParciales.length,
        tipoTraduccion: 'palabra_por_palabra'
    };
}

// Función para buscar frases completas
function buscarFraseCompleta(texto) {
    const textoNormalizado = normalizarTexto(texto);
    
    for (const entrada of diccionario.traducciones) {
        // Solo buscar en entradas que son frases (categorías que empiezan con "frase_")
        if (entrada.categoria && entrada.categoria.startsWith('frase_')) {
            if (direccionTraduccion === 'es-kaq') {
                if (normalizarTexto(entrada.espanol) === textoNormalizado) {
                    return {
                        traduccion: entrada.kachiquel,
                        categoria: entrada.categoria,
                        ejemplo: entrada.ejemplo,
                        tipo: 'frase_completa'
                    };
                }
            } else {
                if (normalizarTexto(entrada.kachiquel) === textoNormalizado) {
                    return {
                        traduccion: entrada.espanol,
                        categoria: entrada.categoria,
                        ejemplo: entrada.ejemplo,
                        tipo: 'frase_completa'
                    };
                }
            }
        }
    }
    
    return null;
}

// Función para buscar coincidencia exacta
function buscarCoincidenciaExacta(palabra) {
    const palabraNormalizada = normalizarTexto(palabra);
    
    for (const entrada of diccionario.traducciones) {
        if (direccionTraduccion === 'es-kaq') {
            if (normalizarTexto(entrada.espanol) === palabraNormalizada) {
                return {
                    traduccion: entrada.kachiquel,
                    ejemplo: entrada.ejemplo,
                    categoria: entrada.categoria
                };
            }
        } else {
            if (normalizarTexto(entrada.kachiquel) === palabraNormalizada) {
                return {
                    traduccion: entrada.espanol,
                    ejemplo: entrada.ejemplo,
                    categoria: entrada.categoria
                };
            }
        }
    }
    
    return null;
}

// Función para buscar coincidencias parciales
function buscarCoincidenciasParciales(palabra) {
    const palabraNormalizada = normalizarTexto(palabra);
    const coincidencias = [];
    
    for (const entrada of diccionario.traducciones) {
        const campoOrigen = direccionTraduccion === 'es-kaq' ? entrada.espanol : entrada.kachiquel;
        const campoDestino = direccionTraduccion === 'es-kaq' ? entrada.kachiquel : entrada.espanol;
        const campoNormalizado = normalizarTexto(campoOrigen);
        
        // Buscar si la palabra está contenida en la entrada o viceversa
        if (campoNormalizado.includes(palabraNormalizada) || palabraNormalizada.includes(campoNormalizado)) {
            coincidencias.push({
                original: campoOrigen,
                traduccion: campoDestino,
                categoria: entrada.categoria || 'general',
                ejemplo: entrada.ejemplo || 'Sin ejemplo disponible',
                similitud: calcularSimilitud(palabraNormalizada, campoNormalizado)
            });
        }
    }
    
    // Ordenar por similitud descendente
    return coincidencias.sort((a, b) => b.similitud - a.similitud);
}

// Función para calcular similitud entre dos palabras
function calcularSimilitud(palabra1, palabra2) {
    const longitud = Math.max(palabra1.length, palabra2.length);
    if (longitud === 0) return 1;
    
    const distancia = calcularDistanciaLevenshtein(palabra1, palabra2);
    return (longitud - distancia) / longitud;
}

// Función para calcular distancia de Levenshtein
function calcularDistanciaLevenshtein(str1, str2) {
    const matriz = [];
    
    for (let i = 0; i <= str2.length; i++) {
        matriz[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
        matriz[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
        for (let j = 1; j <= str1.length; j++) {
            if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                matriz[i][j] = matriz[i - 1][j - 1];
            } else {
                matriz[i][j] = Math.min(
                    matriz[i - 1][j - 1] + 1,
                    matriz[i][j - 1] + 1,
                    matriz[i - 1][j] + 1
                );
            }
        }
    }
    
    return matriz[str2.length][str1.length];
}

// Función para normalizar texto
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remover acentos
        .replace(/[^a-z0-9\s]/g, '') // Remover caracteres especiales
        .trim();
}

// Función para mostrar resultado
function mostrarResultado(resultado) {
    if (!elementos.resultDiv) return;
    
    elementos.resultDiv.classList.remove('loading');
    elementos.resultDiv.classList.add('show-result');
    
    let html = '';
    
    if (resultado.coincidenciasExactas.length > 0) {
        // Mostrar tipo de traducción
        if (resultado.tipoTraduccion === 'frase_completa') {
            html += '<div class="translation-type">✨ <strong>Frase completa encontrada</strong></div>';
            html += `<div class="translation-text">${resultado.traduccionCompleta}</div>`;
            
            // Mostrar información adicional de la frase
            const fraseInfo = resultado.coincidenciasExactas[0];
            if (fraseInfo.categoria) {
                const categoriaTexto = fraseInfo.categoria.replace('frase_', '').replace('_', ' ');
                html += `<div class="phrase-info"><em>Categoría: ${categoriaTexto}</em></div>`;
            }
            if (fraseInfo.ejemplo) {
                html += `<div class="phrase-example"><strong>Ejemplo:</strong> ${fraseInfo.ejemplo}</div>`;
            }
        } else {
            html += '<div class="translation-type">📝 <strong>Traducción palabra por palabra</strong></div>';
            html += `<div class="translation-text">${resultado.traduccionCompleta}</div>`;
            
            // Mostrar ejemplos de palabras encontradas
            if (resultado.coincidenciasExactas.length > 0) {
                html += '<div class="word-examples">';
                html += '<h4>💡 Ejemplos de uso:</h4>';
                
                resultado.coincidenciasExactas.forEach(item => {
                    if (item.ejemplo) {
                        html += `<div class="example-item">`;
                        html += `<strong>"${item.original}"</strong> → ${item.traduccion}`;
                        if (item.categoria) {
                            html += ` <em>(${item.categoria})</em>`;
                        }
                        html += `<br><span class="example-text">📖 ${item.ejemplo}</span>`;
                        html += `</div>`;
                    }
                });
                
                html += '</div>';
            }
        }
        
        if (resultado.coincidenciasParciales.length > 0) {
            html += '<div class="partial-matches">';
            html += '<h4>Palabras no encontradas - Sugerencias:</h4>';
            
            resultado.coincidenciasParciales.forEach(item => {
                html += `<div class="match-group">`;
                html += `<strong>"${item.original}"</strong> - Posibles coincidencias:`;
                
                item.sugerencias.forEach(sugerencia => {
                    html += `<div class="match-item">`;
                    html += `${sugerencia.original} → ${sugerencia.traduccion}`;
                    if (sugerencia.categoria) {
                        html += ` <em>(${sugerencia.categoria})</em>`;
                    }
                    if (sugerencia.ejemplo) {
                        html += `<br><span class="example-text">📖 ${sugerencia.ejemplo}</span>`;
                    }
                    html += `</div>`;
                });
                
                html += `</div>`;
            });
            
            html += '</div>';
        }
    } else {
        html += '<div class="no-translation">';
        html += 'No se encontraron traducciones exactas para el texto ingresado.';
        html += '</div>';
        
        if (resultado.coincidenciasParciales.length > 0) {
            html += '<div class="partial-matches">';
            html += '<h4>Sugerencias basadas en coincidencias parciales:</h4>';
            
            resultado.coincidenciasParciales.forEach(item => {
                html += `<div class="match-group">`;
                html += `<strong>"${item.original}"</strong>:`;
                
                item.sugerencias.forEach(sugerencia => {
                    html += `<div class="match-item">`;
                    html += `${sugerencia.original} → ${sugerencia.traduccion}`;
                    if (sugerencia.categoria) {
                        html += ` <em>(${sugerencia.categoria})</em>`;
                    }
                    if (sugerencia.ejemplo) {
                        html += `<br><span class="example-text">📖 ${sugerencia.ejemplo}</span>`;
                    }
                    html += `</div>`;
                });
                
                html += `</div>`;
            });
            
            html += '</div>';
        }
    }
    
    elementos.resultDiv.innerHTML = html;
    
    // Actualizar estado de búsqueda
    const totalPalabras = resultado.textoOriginal.split(/\s+/).filter(p => p.trim()).length;
    const palabrasEncontradas = resultado.coincidenciasExactas.length;
    
    mostrarEstadoCarga(`Búsqueda completada: ${palabrasEncontradas}/${totalPalabras} palabras encontradas`);
}

// Función para mostrar estado de carga
function mostrarCargando() {
    if (!elementos.resultDiv) return;
    
    elementos.resultDiv.classList.add('loading');
    elementos.resultDiv.innerHTML = '<p class="placeholder-text">Traduciendo...</p>';
    
    if (elementos.translateBtn) {
        elementos.translateBtn.disabled = true;
    }
}

// Función para mostrar error
function mostrarError(mensaje) {
    if (!elementos.resultDiv) return;
    
    elementos.resultDiv.classList.remove('loading');
    elementos.resultDiv.innerHTML = `<div class="no-translation">${mensaje}</div>`;
    
    if (elementos.translateBtn) {
        elementos.translateBtn.disabled = false;
    }
}

// Función para mostrar estado de carga en el área de información
function mostrarEstadoCarga(mensaje) {
    if (elementos.searchStatus) {
        elementos.searchStatus.textContent = mensaje;
    }
    
    if (elementos.translateBtn) {
        elementos.translateBtn.disabled = false;
    }
}

// Función para limpiar resultados
function limpiarResultados() {
    if (elementos.resultDiv) {
        elementos.resultDiv.classList.remove('show-result', 'loading');
        elementos.resultDiv.innerHTML = '<p class="placeholder-text">La traducción aparecerá aquí...</p>';
    }
    
    if (elementos.searchStatus) {
        elementos.searchStatus.textContent = '';
    }
}

// Función para limpiar todo
function limpiarTodo() {
    if (elementos.inputText) {
        elementos.inputText.value = '';
        elementos.inputText.focus();
    }
    
    limpiarResultados();
}

// Función para manejar errores globales
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
    mostrarEstadoCarga('Se produjo un error. Por favor, recarga la página.');
});

// Función para manejar errores de carga de recursos
window.addEventListener('unhandledrejection', function(e) {
    console.error('Error no manejado:', e.reason);
    mostrarEstadoCarga('Error de conexión. Verifica tu conexión a internet.');
});