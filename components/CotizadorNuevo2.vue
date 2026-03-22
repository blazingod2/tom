<template>
  <div class="max-w-5xl mx-auto p-6">
    <h1 class="text-3xl font-bold text-center mb-6 text-gray-800">
      {{ material.nombre }}
    </h1>
    
    <p v-if="material.indice !== 'Múltiple'" class="text-center text-lg text-gray-600 mb-8">
      Índice de refracción: <strong class="text-gray-800">{{ material.indice }}</strong>
    </p>
    
    <div v-if="material.tieneOpcionesHCAR" class="flex justify-center gap-8 mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <label class="flex items-center gap-2 cursor-pointer text-lg text-gray-700 hover:text-blue-600 transition-colors">
        <input 
          type="radio" 
          v-model="tipoSeleccionado" 
          value="HC"
          class="w-5 h-5 text-blue-600 focus:ring-blue-500"
        /> Solo HC
      </label>
      <label class="flex items-center gap-2 cursor-pointer text-lg text-gray-700 hover:text-blue-600 transition-colors">
        <input 
          type="radio" 
          v-model="tipoSeleccionado" 
          value="HC+AR"
          class="w-5 h-5 text-blue-600 focus:ring-blue-500"
        /> HC + AR
      </label>
    </div>
    
    <div v-if="material.categoria === 'monofocal_cristal'" class="flex justify-center gap-8 mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <label class="flex items-center gap-2 cursor-pointer text-lg text-gray-700 hover:text-blue-600 transition-colors">
        <input 
          type="radio" 
          v-model="tipoCristal" 
          value="W"
          class="w-5 h-5 text-blue-600 focus:ring-blue-500"
        /> W (Blanco)
      </label>
      <label class="flex items-center gap-2 cursor-pointer text-lg text-gray-700 hover:text-blue-600 transition-colors">
        <input 
          type="radio" 
          v-model="tipoCristal" 
          value="PGX"
          class="w-5 h-5 text-blue-600 focus:ring-blue-500"
        /> PGX
      </label>
    </div>
    
    <div v-if="esBifocalOProgresivo" class="my-8">
      <div class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
          1. Selecciona el tipo de lente
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            v-for="tipo in tiposBase" 
            :key="tipo"
            @click="seleccionarTipoBase(tipo)"
            :class="[
              'border-2 rounded-lg p-5 cursor-pointer transition-all duration-300 text-center',
              tipoBaseSeleccionado === tipo 
                ? 'border-green-500 bg-green-50 shadow-md' 
                : 'border-gray-200 bg-gray-50 hover:-translate-y-1 hover:shadow-md hover:border-blue-400'
            ]"
          >
            <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ tipo }}</h3>
            <p class="text-sm text-gray-500">{{ getCantidadPorTipo(tipo) }} opciones disponibles</p>
          </div>
        </div>
      </div>
      
      <div v-if="tipoBaseSeleccionado" class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
          2. Selecciona la variante
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            v-for="serie in seriesPorTipoBase" 
            :key="serie.nombre"
            @click="seleccionarSerie(serie)"
            :class="[
              'border-2 rounded-lg p-5 cursor-pointer transition-all duration-300 flex justify-between items-center',
              serieSeleccionada?.nombre === serie.nombre 
                ? 'border-green-500 bg-green-50 shadow-md' 
                : 'border-gray-200 bg-white hover:-translate-y-1 hover:shadow-md hover:border-blue-400'
            ]"
          >
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ serie.nombre }}</h3>
              <p v-if="serie.diseño" class="text-sm text-gray-600">Diseño: {{ serie.diseño }}</p>
              <p v-if="serie.tratamiento" class="text-sm text-gray-600">Tratamiento: {{ serie.tratamiento }}</p>
            </div>
            <p class="text-xl font-bold text-green-600 ml-4">${{ serie.precio }}</p>
          </div>
        </div>
      </div>
      
      <div v-if="material.restriccion" class="bg-blue-50 text-blue-800 p-4 rounded-lg my-5 text-center text-lg border border-blue-100">
        <strong class="font-bold">Restricciones:</strong> {{ material.restriccion }}
      </div>
      
      <div v-if="serieSeleccionada" class="text-center p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl mt-6 shadow-lg">
        <h3 class="text-lg opacity-90 mb-2">Lente seleccionado:</h3>
        <p class="text-2xl font-bold mb-4">{{ tipoBaseSeleccionado }} - {{ serieSeleccionada.nombre }}</p>
        <p class="text-3xl font-bold">Precio por pieza: ${{ serieSeleccionada.precio }}</p>
      </div>
    </div>
    
    <div v-else-if="esSolarSimple" class="my-8">
      <div class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
          1. Selecciona el tipo de lente solar
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="tipo in tiposBaseSolares" 
            :key="tipo"
            @click="seleccionarTipoBase(tipo)"
            :class="[
              'border-2 rounded-lg p-5 cursor-pointer transition-all duration-300 text-center',
              tipoBaseSeleccionado === tipo 
                ? 'border-green-500 bg-green-50 shadow-md' 
                : 'border-gray-200 bg-gray-50 hover:-translate-y-1 hover:shadow-md hover:border-blue-400'
            ]"
          >
            <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ tipo }}</h3>
            <p class="text-sm text-gray-500">{{ getCantidadPorTipoSolar(tipo) }} opciones disponibles</p>
          </div>
        </div>
      </div>
      
      <div v-if="tipoBaseSeleccionado" class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
          2. Selecciona el color/variante
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            v-for="serie in seriesPorTipoBase" 
            :key="serie.nombre"
            @click="seleccionarSerie(serie)"
            :class="[
              'border-2 rounded-lg p-5 cursor-pointer transition-all duration-300 flex justify-between items-center',
              serieSeleccionada?.nombre === serie.nombre 
                ? 'border-green-500 bg-green-50 shadow-md' 
                : 'border-gray-200 bg-white hover:-translate-y-1 hover:shadow-md hover:border-blue-400'
            ]"
          >
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ serie.nombre }}</h3>
              <p v-if="serie.colores" class="text-sm text-gray-600">Colores: {{ serie.colores }}</p>
              <p v-if="serie.Rx" class="text-sm text-gray-600">Rx: {{ serie.Rx }}</p>
            </div>
            <p class="text-xl font-bold text-green-600 ml-4">${{ serie.precio }}</p>
          </div>
        </div>
      </div>
      
      <div v-if="serieSeleccionada" class="text-center p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl mt-6 shadow-lg">
        <h3 class="text-lg opacity-90 mb-2">Lente seleccionado:</h3>
        <p class="text-2xl font-bold mb-4">{{ tipoBaseSeleccionado }} - {{ serieSeleccionada.nombre }}</p>
        <p class="text-3xl font-bold">Precio por pieza: ${{ serieSeleccionada.precio }}</p>
      </div>
    </div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      <div class="border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
        <h2 class="text-xl font-bold text-blue-600 mb-5">Ojo Derecho (OD)</h2>
        
        <label class="block text-sm font-semibold text-gray-700 mb-1">Esfera</label>
        <input 
          v-model.number="od.esfera" 
          type="number" 
          step="0.25" 
          placeholder="Ej: -2.00"
          class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4 transition-all"
        />
        
        <label class="block text-sm font-semibold text-gray-700 mb-1">Cilindro</label>
        <input 
          v-model.number="od.cilindro" 
          type="number" 
          step="0.25" 
          placeholder="Ej: -1.00"
          class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4 transition-all"
        />
        
        <div class="mt-4 font-semibold min-h-[70px]">
          <div v-if="od.resultado" class="bg-blue-50 p-4 rounded-md border border-blue-100">
            <p class="text-gray-800">{{ od.resultado.nombre }}</p>
            <p class="text-green-600 text-lg mt-1">${{ od.resultado.precio }}</p>
          </div>
          <div v-else-if="od.tocado" class="bg-red-50 p-4 rounded-md border border-red-100 text-red-600">
            <p>No coincide con ninguna serie</p>
          </div>
          <div v-else class="bg-gray-50 p-4 rounded-md text-gray-400">
            <p>Ingresa valores para calcular</p>
          </div>
        </div>
      </div>
      
      <div class="border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
        <h2 class="text-xl font-bold text-blue-600 mb-5">Ojo Izquierdo (OI)</h2>
        
        <label class="block text-sm font-semibold text-gray-700 mb-1">Esfera</label>
        <input 
          v-model.number="oi.esfera" 
          type="number" 
          step="0.25" 
          placeholder="Ej: -2.00"
          class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4 transition-all"
        />
        
        <label class="block text-sm font-semibold text-gray-700 mb-1">Cilindro</label>
        <input 
          v-model.number="oi.cilindro" 
          type="number" 
          step="0.25" 
          placeholder="Ej: -1.00"
          class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4 transition-all"
        />
        
        <div class="mt-4 font-semibold min-h-[70px]">
          <div v-if="oi.resultado" class="bg-blue-50 p-4 rounded-md border border-blue-100">
            <p class="text-gray-800">{{ oi.resultado.nombre }}</p>
            <p class="text-green-600 text-lg mt-1">${{ oi.resultado.precio }}</p>
          </div>
          <div v-else-if="oi.tocado" class="bg-red-50 p-4 rounded-md border border-red-100 text-red-600">
            <p>No coincide con ninguna serie</p>
          </div>
          <div v-else class="bg-gray-50 p-4 rounded-md text-gray-400">
            <p>Ingresa valores para calcular</p>
          </div>
        </div>
      </div>
    </div>
    
    <div v-if="!esSelectorSimple && total > 0" class="text-center my-8 p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold mb-2">Total por par</h2>
      <h3 class="text-5xl font-extrabold mb-4">${{ total }}</h3>
      <p class="text-lg opacity-90">
        OD ${{ od.resultado?.precio || 0 }} | OI ${{ oi.resultado?.precio || 0 }}
      </p>
    </div>
    
    <div v-if="esSelectorSimple && serieSeleccionada" class="text-center my-8 p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold mb-2">Total por pieza</h2>
      <h3 class="text-5xl font-extrabold mb-4">${{ serieSeleccionada.precio }}</h3>
      <p v-if="material.restriccion" class="text-sm opacity-80 mt-2">* Precio por pieza, requiere par</p>
    </div>
    
    <div class="flex justify-center gap-4 my-8">
      <button 
        @click="calcular" 
        :disabled="!puedeCalcular"
        v-if="!esSelectorSimple"
        class="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
      >
        Calcular
      </button>
      <button 
        @click="limpiar"
        class="px-8 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 hover:-translate-y-0.5 hover:shadow-lg transition-all"
      >
        Limpiar
      </button>
    </div>
    
    <template v-if="!esSelectorSimple">
      <h2 class="text-2xl font-bold text-center mt-12 mb-6 text-gray-800">Series disponibles</h2>
      <div class="overflow-x-auto rounded-xl shadow-sm border border-gray-200 mb-8">
        <table class="w-full text-left border-collapse bg-white">
          <thead class="bg-gray-100 text-gray-700">
            <tr>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Serie</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Esfera</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Cilindro</th>
              <th v-if="material.tieneOpcionesHCAR || material.categoria === 'monofocal_cristal'" class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Tipo</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Precio</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="(serie, index) in seriesFiltradas" 
              :key="index"
              :class="[
                'hover:bg-gray-50 transition-colors',
                serie.tipo === tipoSeleccionado ? 'bg-blue-50/50' : ''
              ]"
            >
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-800">{{ serie.nombre }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.esfera || '-' }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.cilindro || '-' }}</td>
              <td v-if="material.tieneOpcionesHCAR || material.categoria === 'monofocal_cristal'" class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">
                {{ serie.tipo || '-' }}
              </td>
              <td class="border-b border-gray-100 px-6 py-4 text-center font-semibold text-green-600">${{ serie.precio }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>

<script setup>
import { reactive, ref, computed, watch } from "vue"

const props = defineProps({
  material: Object
})

// Estados reactivos
// Se añade 'tocado' a od y oi para el cálculo automático
const od = reactive({ esfera: null, cilindro: null, resultado: null, tocado: false })
const oi = reactive({ esfera: null, cilindro: null, resultado: null, tocado: false })
const tipoSeleccionado = ref("HC")
const tipoCristal = ref("W")
const tipoBaseSeleccionado = ref(null)
const serieSeleccionada = ref(null)
const total = ref(0)

// Computed properties para categorías
const esSelectorSimple = computed(() => {
  return props.material.categoria === 'bifocal' || 
         props.material.categoria === 'progresivo' || 
         props.material.categoria === 'solar'
})

const esBifocalOProgresivo = computed(() => {
  return props.material.categoria === 'bifocal' || props.material.categoria === 'progresivo'
})

const esSolarSimple = computed(() => {
  return props.material.categoria === 'solar'
})

// Tipos base para bifocales y progresivos
const tiposBase = computed(() => {
  if (!props.material.series) return []
  
  const tipos = new Set()
  props.material.series.forEach(serie => {
    if (serie.tipo) {
      tipos.add(serie.tipo)
    }
  })
  
  return Array.from(tipos).sort()
})

// Tipos base para solares
const tiposBaseSolares = computed(() => {
  if (!props.material.series) return []
  
  const grupos = {
    'Entintadas': ['Entintada Uniforme', 'Entintada Desvanecido'],
    'Polarizadas': ['Polarizada', 'Polarizada para Recorte', 'Polarizada Espejo'],
    'Espejos': ['Espejo'],
    'Cristal': ['Cristal G-15']
  }
  
  return Object.keys(grupos)
})

// Series filtradas por tipo base seleccionado
const seriesPorTipoBase = computed(() => {
  if (!tipoBaseSeleccionado.value || !props.material.series) return []
  
  if (esBifocalOProgresivo.value) {
    return props.material.series.filter(serie => serie.tipo === tipoBaseSeleccionado.value)
  } else if (esSolarSimple.value) {
    const grupos = {
      'Entintadas': ['Entintada Uniforme', 'Entintada Desvanecido'],
      'Polarizadas': ['Polarizada', 'Polarizada para Recorte', 'Polarizada Espejo'],
      'Espejos': ['Espejo'],
      'Cristal': ['Cristal G-15']
    }
    
    const nombresGrupo = grupos[tipoBaseSeleccionado.value] || []
    return props.material.series.filter(serie => 
      nombresGrupo.some(nombre => serie.nombre.includes(nombre))
    )
  }
  
  return []
})

const seriesFiltradas = computed(() => {
  if (!props.material.series) return []
  
  if (props.material.tieneOpcionesHCAR) {
    return props.material.series.filter(s => s.tipo === tipoSeleccionado.value)
  }
  
  if (props.material.categoria === 'monofocal_cristal') {
    return props.material.series.filter(s => s.tipo === tipoCristal.value)
  }
  
  return props.material.series
})

const puedeCalcular = computed(() => {
  if (esSelectorSimple.value) return true
  return od.esfera !== null && od.cilindro !== null && 
         oi.esfera !== null && oi.cilindro !== null
})

// Métodos
const getCantidadPorTipo = (tipo) => {
  if (!props.material.series) return 0
  return props.material.series.filter(s => s.tipo === tipo).length
}

const getCantidadPorTipoSolar = (tipo) => {
  if (!props.material.series) return 0
  
  const grupos = {
    'Entintadas': ['Entintada Uniforme', 'Entintada Desvanecido'],
    'Polarizadas': ['Polarizada', 'Polarizada para Recorte', 'Polarizada Espejo'],
    'Espejos': ['Espejo'],
    'Cristal': ['Cristal G-15']
  }
  
  const nombresGrupo = grupos[tipo] || []
  return props.material.series.filter(serie => 
    nombresGrupo.some(nombre => serie.nombre.includes(nombre))
  ).length
}

const seleccionarTipoBase = (tipo) => {
  tipoBaseSeleccionado.value = tipo
  serieSeleccionada.value = null
  total.value = 0
}

const seleccionarSerie = (serie) => {
  serieSeleccionada.value = serie
  total.value = serie.precio
}

const buscarSerie = (esfera, cilindro) => {
  if (esfera === null || cilindro === null || esfera === "" || cilindro === "") {
    return null
  }
  
  const e = Number(esfera)
  const c = Math.abs(Number(cilindro))
  
  for (const serie of seriesFiltradas.value) {
    if (!serie.esfera || !serie.cilindro) continue
    
    try {
      const [esfRango, cilRango] = parseRangos(serie.esfera, serie.cilindro)
      
      if (e >= esfRango.min && e <= esfRango.max && 
          c >= cilRango.min && c <= cilRango.max) {
        return serie
      }
    } catch (error) {
      console.error('Error parsing range:', error)
    }
  }
  return null
}

const parseRangos = (esferaStr, cilindroStr) => {
  const parseRango = (str) => {
    if (str.includes(' a ')) {
      const parts = str.split(' a ').map(v => parseFloat(v.replace('+', '')))
      return {
        min: Math.min(parts[0], parts[1]),
        max: Math.max(parts[0], parts[1])
      }
    } else if (str.includes(' y ')) {
      const firstRange = str.split(' y ')[0]
      return parseRango(firstRange)
    } else {
      const val = parseFloat(str.replace('+', ''))
      return { min: val, max: val }
    }
  }
  
  return [parseRango(esferaStr), parseRango(cilindroStr)]
}

// LOGICA DE CALCULO AUTOMÁTICO
const actualizarTotal = () => {
  if (esSelectorSimple.value) return;

  if (od.tocado) {
    od.resultado = buscarSerie(od.esfera, od.cilindro)
  }
  
  if (oi.tocado) {
    oi.resultado = buscarSerie(oi.esfera, oi.cilindro)
  }
  
  if (od.resultado && oi.resultado) {
    total.value = od.resultado.precio + oi.resultado.precio
  } else {
    total.value = 0
  }
}

// Watchers para calculo automatico
watch(
  () => [od.esfera, od.cilindro],
  () => {
    od.tocado = true
    actualizarTotal()
  }
)

watch(
  () => [oi.esfera, oi.cilindro],
  () => {
    oi.tocado = true
    actualizarTotal()
  }
)

// Este watcher asegura que si el usuario cambia el tipo (HC/AR o Cristal W/PGX)
// los resultados se recalentarán con las series correctas.
watch([tipoSeleccionado, tipoCristal], () => {
  tipoBaseSeleccionado.value = null
  serieSeleccionada.value = null
  // Si los inputs de OD/OI ya fueron tocados, recalcula. Si no, limpia.
  if (od.tocado || oi.tocado) {
    actualizarTotal()
  } else {
    total.value = 0
  }
})

// Función del botón "Calcular" explícito (Forza el estado tocado)
const calcular = () => {
  if (esSelectorSimple.value) return;
  od.tocado = true;
  oi.tocado = true;
  actualizarTotal();
}

const limpiar = () => {
  od.esfera = null
  od.cilindro = null
  oi.esfera = null
  oi.cilindro = null
  od.resultado = null
  oi.resultado = null
  od.tocado = false
  oi.tocado = false
  tipoBaseSeleccionado.value = null
  serieSeleccionada.value = null
  total.value = 0
}
</script>