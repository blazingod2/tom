<template>
  <div class="max-w-5xl mx-auto p-6">
    <h1 class="text-3xl font-bold text-center mb-2 text-gray-800">
      {{ material.nombre }}
    </h1>
    <p class="text-center text-lg text-gray-600 mb-8 font-medium">
      {{ material.marca }} <span v-if="material.indice">| Índice: {{ material.indice }}</span><span v-else>| Índice: Varios</span>
    </p>

    <div v-if="material.categoria === 'semiterminado'" class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
        Selecciona el tipo de lente (Semiterminado)
      </h2>

      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 mb-2">Modelo:</label>
        <select v-model="modeloSeleccionado" @change="cambiarModelo" class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all">
          <option :value="null">Selecciona un modelo</option>
          <option v-for="serie in material.series" :key="serie.nombre" :value="serie">
            {{ serie.nombre }}
          </option>
        </select>
      </div>

      <div v-if="modeloSeleccionado" class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-wrap gap-4 text-sm text-gray-700">
          <p><strong class="text-gray-900">Tipo:</strong> {{ modeloSeleccionado.tipo }}</p>
          <p v-if="modeloSeleccionado.indice"><strong class="text-gray-900">Índice:</strong> {{ modeloSeleccionado.indice }}</p>
          <p v-if="modeloSeleccionado.tratamiento"><strong class="text-gray-900">Tratamiento:</strong> {{ modeloSeleccionado.tratamiento }}</p>
          <p v-if="modeloSeleccionado.colores"><strong class="text-gray-900">Colores:</strong> {{ modeloSeleccionado.colores }}</p>
          <p class="w-full mt-2"><strong class="text-gray-900">Bases disponibles:</strong> {{ modeloSeleccionado.bases }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Base:</label>
            <select v-model="baseSeleccionada" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option :value="null">Selecciona una base</option>
              <option v-for="base in basesDisponibles" :key="base" :value="base">
                Base {{ base }}
              </option>
            </select>
          </div>

          <div v-if="modeloSeleccionado.opcionesAR">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Color AR:</label>
            <select v-model="colorARSeleccionado" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option :value="null">Selecciona color</option>
              <option v-for="color in material.coloresAR" :key="color" :value="color">
                {{ color }}
              </option>
            </select>
          </div>
        </div>

        <div class="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-center">
          <p class="text-lg text-gray-800">Precio base: <strong class="text-2xl text-blue-600">${{ modeloSeleccionado.precio }}</strong></p>
          <p class="text-sm text-gray-500 mt-1 italic">* El precio final puede variar según la base seleccionada</p>
        </div>
      </div>
    </div>

    <div v-else-if="material.categoria === 'semiterminado-bifocal'" class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
        Selecciona el tipo de lente (Bifocal / Progresivo)
      </h2>

      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 mb-2">Modelo:</label>
        <select v-model="modeloSeleccionado" @change="cambiarModelo" class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
          <option :value="null">Selecciona un modelo</option>
          <option v-for="serie in material.series" :key="serie.nombre" :value="serie">
            {{ serie.nombre }}
          </option>
        </select>
      </div>

      <div v-if="modeloSeleccionado" class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-wrap gap-4 text-sm text-gray-700">
          <p><strong class="text-gray-900">Tipo:</strong> {{ modeloSeleccionado.tipo }}</p>
          <p v-if="modeloSeleccionado.indice"><strong class="text-gray-900">Índice:</strong> {{ modeloSeleccionado.indice }}</p>
          <p v-if="modeloSeleccionado.tratamiento"><strong class="text-gray-900">Tratamiento:</strong> {{ modeloSeleccionado.tratamiento }}</p>
          <p v-if="modeloSeleccionado.add"><strong class="text-gray-900">Add:</strong> {{ modeloSeleccionado.add }}</p>
          <p class="w-full mt-2" v-if="modeloSeleccionado.bases"><strong class="text-gray-900">Bases disponibles:</strong> {{ modeloSeleccionado.bases }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-if="modeloSeleccionado.bases">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Base:</label>
            <select v-model="baseSeleccionada" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option :value="null">Selecciona una base</option>
              <option v-for="base in basesDisponibles" :key="base" :value="base">
                Base {{ base }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Adición (ADD):</label>
            <input v-model.number="add" type="number" step="0.25" placeholder="Ej: 2.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
          </div>
        </div>

        <div class="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-center">
          <p class="text-lg text-gray-800">Precio: <strong class="text-2xl text-blue-600">${{ modeloSeleccionado.precio }}</strong></p>
        </div>
      </div>
    </div>

    <div v-else-if="material.categoria === 'bifocal-progresivo-terminado'" class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
        Configuración de Graduación (Terminados)
      </h2>

      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 mb-2">Modelo:</label>
        <select v-model="modeloSeleccionado" @change="cambiarModelo" class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
          <option :value="null">Selecciona un modelo</option>
          <option v-for="serie in material.series" :key="serie.nombre" :value="serie">
            {{ serie.nombre }}
          </option>
        </select>
      </div>

      <div v-if="modeloSeleccionado" class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-wrap gap-4 text-sm text-gray-700">
          <p><strong class="text-gray-900">Tipo:</strong> {{ modeloSeleccionado.tipo }}</p>
          <p v-if="modeloSeleccionado.indice"><strong class="text-gray-900">Índice:</strong> {{ modeloSeleccionado.indice }}</p>
          <p v-if="modeloSeleccionado.tratamiento"><strong class="text-gray-900">Tratamiento:</strong> {{ modeloSeleccionado.tratamiento }}</p>
        </div>

        <div v-if="material.restriccion" class="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-yellow-800 text-center font-medium">
          <strong>Restricciones:</strong> {{ material.restriccion }}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="border border-gray-200 bg-gray-50 rounded-xl p-6 shadow-sm">
            <h3 class="text-xl font-bold text-blue-600 mb-5 pb-2 border-b-2 border-blue-100">Ojo Derecho (OD)</h3>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Esfera</label>
            <input v-model.number="od.esfera" type="number" step="0.25" placeholder="Ej: -2.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4" />
            <label class="block text-sm font-semibold text-gray-700 mb-1">Cilindro</label>
            <input v-model.number="od.cilindro" type="number" step="0.25" placeholder="Ej: -1.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div class="border border-gray-200 bg-gray-50 rounded-xl p-6 shadow-sm">
            <h3 class="text-xl font-bold text-blue-600 mb-5 pb-2 border-b-2 border-blue-100">Ojo Izquierdo (OI)</h3>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Esfera</label>
            <input v-model.number="oi.esfera" type="number" step="0.25" placeholder="Ej: -2.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4" />
            <label class="block text-sm font-semibold text-gray-700 mb-1">Cilindro</label>
            <input v-model.number="oi.cilindro" type="number" step="0.25" placeholder="Ej: -1.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div class="flex justify-center mt-4">
          <div class="w-full md:w-1/3 border border-purple-200 bg-purple-50 rounded-xl p-6 shadow-sm">
            <label class="block text-center text-sm font-bold text-purple-700 mb-2">Adición (ADD)</label>
            <input v-model.number="add" type="number" step="0.25" placeholder="Ej: 2.00" class="w-full px-4 py-3 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-center" />
          </div>
        </div>

        <div class="mt-8 p-6 bg-blue-50 border border-blue-100 rounded-xl text-center">
          <p class="text-lg text-gray-700 mb-2">Precio por pieza: <strong>${{ modeloSeleccionado.precio }}</strong></p>
          <p v-if="total > 0" class="text-2xl text-blue-800 font-bold">Total por par: ${{ total }}</p>
        </div>
      </div>
    </div>

    <div v-else class="mb-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
          <h2 class="text-xl font-bold text-blue-600 mb-5 pb-2 border-b-2 border-blue-100">Ojo Derecho (OD)</h2>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Esfera</label>
          <input v-model.number="od.esfera" type="number" step="0.25" placeholder="Ej: -2.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 transition-all" />
          
          <label class="block text-sm font-semibold text-gray-700 mb-1">Cilindro</label>
          <input v-model.number="od.cilindro" type="number" step="0.25" placeholder="Ej: -1.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 transition-all" />
          
          <div class="mt-4 font-semibold min-h-[70px]">
            <div v-if="serieEncontradaOD" class="bg-blue-50 p-4 rounded-md border border-blue-100">
              <p class="text-gray-800">{{ serieEncontradaOD.nombre }}</p>
              <p class="text-green-600 text-lg mt-1">${{ serieEncontradaOD.precio }}</p>
            </div>
            <div v-else-if="od.esfera !== null && od.cilindro !== null" class="bg-red-50 p-4 rounded-md border border-red-100 text-red-600">
              <p>No coincide con ninguna serie</p>
            </div>
            <div v-else class="bg-gray-50 p-4 rounded-md text-gray-400">
              <p>Ingresa valores para calcular</p>
            </div>
          </div>
        </div>

        <div class="border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
          <h2 class="text-xl font-bold text-blue-600 mb-5 pb-2 border-b-2 border-blue-100">Ojo Izquierdo (OI)</h2>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Esfera</label>
          <input v-model.number="oi.esfera" type="number" step="0.25" placeholder="Ej: -2.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 transition-all" />
          
          <label class="block text-sm font-semibold text-gray-700 mb-1">Cilindro</label>
          <input v-model.number="oi.cilindro" type="number" step="0.25" placeholder="Ej: -1.00" class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 transition-all" />
          
          <div class="mt-4 font-semibold min-h-[70px]">
            <div v-if="serieEncontradaOI" class="bg-blue-50 p-4 rounded-md border border-blue-100">
              <p class="text-gray-800">{{ serieEncontradaOI.nombre }}</p>
              <p class="text-green-600 text-lg mt-1">${{ serieEncontradaOI.precio }}</p>
            </div>
            <div v-else-if="oi.esfera !== null && oi.cilindro !== null" class="bg-red-50 p-4 rounded-md border border-red-100 text-red-600">
              <p>No coincide con ninguna serie</p>
            </div>
            <div v-else class="bg-gray-50 p-4 rounded-md text-gray-400">
              <p>Ingresa valores para calcular</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!esSemiterminado && total > 0" class="text-center my-8 p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold mb-2">Total por par</h2>
      <h3 class="text-5xl font-extrabold mb-4">${{ total }}</h3>
      <p v-if="!esBifocalTerminado" class="text-lg opacity-90">
        OD ${{ serieEncontradaOD?.precio || 0 }} | OI ${{ serieEncontradaOI?.precio || 0 }}
      </p>
    </div>

    <div class="flex justify-center gap-4 my-8">
      <button @click="limpiar" class="px-8 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 hover:-translate-y-0.5 hover:shadow-lg transition-all">
        Limpiar Datos
      </button>
    </div>

    <div v-if="!esSemiterminado && !esBifocalTerminado && material.series" class="mt-12">
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-800">Series disponibles</h2>
      <div class="overflow-x-auto rounded-xl shadow-sm border border-gray-200">
        <table class="w-full text-left border-collapse bg-white">
          <thead class="bg-gray-100 text-gray-700">
            <tr>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Serie</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Esfera</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Cilindro</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Precio</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="serie in material.series" :key="serie.nombre" 
                :class="[
                  'hover:bg-gray-50 transition-colors',
                  (serie.nombre === serieEncontradaOD?.nombre || serie.nombre === serieEncontradaOI?.nombre) ? 'bg-blue-50' : ''
                ]">
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-800 font-medium">{{ serie.nombre }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.esfera || '-' }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.cilindro || '-' }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-green-600 font-bold">${{ serie.precio }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch } from "vue"

const props = defineProps({
  material: Object
})

// Estados para entrada de datos
const od = reactive({ esfera: null, cilindro: null })
const oi = reactive({ esfera: null, cilindro: null })
const add = ref(null)

// Estados para resultados
const serieEncontradaOD = ref(null)
const serieEncontradaOI = ref(null)
const total = ref(0)

// Estados para semiterminados
const modeloSeleccionado = ref(null)
const baseSeleccionada = ref(null)
const colorARSeleccionado = ref(null)

// Computed
const esSemiterminado = computed(() => {
  return props.material.categoria === 'semiterminado' || props.material.categoria === 'semiterminado-bifocal'
})

const esBifocalTerminado = computed(() => {
  return props.material.categoria === 'bifocal-progresivo-terminado'
})

const basesDisponibles = computed(() => {
  if (!modeloSeleccionado.value || !modeloSeleccionado.value.bases) return []
  return modeloSeleccionado.value.bases.split('-').map(b => b.trim())
})

// === MAGIA DEL CÁLCULO AUTOMÁTICO ===
watch([od, oi, modeloSeleccionado], () => {
  if (esSemiterminado.value) {
    total.value = 0; 
  } else if (esBifocalTerminado.value) {
    if (modeloSeleccionado.value && (od.esfera !== null || oi.esfera !== null)) {
      total.value = modeloSeleccionado.value.precio * 2;
    } else {
      total.value = 0;
    }
  } else {
    // Cálculo para Monofocales Normales
    serieEncontradaOD.value = buscarSerie(od.esfera, od.cilindro);
    serieEncontradaOI.value = buscarSerie(oi.esfera, oi.cilindro);
    
    if (serieEncontradaOD.value && serieEncontradaOI.value) {
      total.value = serieEncontradaOD.value.precio + serieEncontradaOI.value.precio;
    } else {
      total.value = 0;
    }
  }
}, { deep: true }) 

const buscarSerie = (esfera, cilindro) => {
  if (esfera === null || cilindro === null || isNaN(esfera) || isNaN(cilindro)) {
    return null
  }
  
  const e = Number(esfera)
  const c = Number(cilindro) // <-- CORRECCIÓN: Se eliminó Math.abs para respetar cilindros negativos
  
  for (const serie of props.material.series) {
    if (serie.esfera == null || serie.cilindro == null) continue
    
    try {
      const esfRango = parseRango(serie.esfera)
      const cilRango = parseRango(serie.cilindro)
      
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

const parseRango = (val) => {
  if (val === null || val === undefined || val === '') return { min: 0, max: 0 }
  
  // <-- CORRECCIÓN: Convertir explícitamente a String y minúsculas para evitar errores si llega como Number
  const str = String(val).toLowerCase().trim() 
  
  if (str.includes(' a ')) {
    const parts = str.split(' a ').map(v => parseFloat(v.replace('+', '')))
    return {
      min: Math.min(parts[0], parts[1]),
      max: Math.max(parts[0], parts[1])
    }
  } else {
    const num = parseFloat(str.replace('+', ''))
    return { min: num, max: num }
  }
}

const cambiarModelo = () => {
  baseSeleccionada.value = null
  colorARSeleccionado.value = null
  add.value = null
}

const limpiar = () => {
  od.esfera = null
  od.cilindro = null
  oi.esfera = null
  oi.cilindro = null
  add.value = null
  serieEncontradaOD.value = null
  serieEncontradaOI.value = null
  total.value = 0
  
  modeloSeleccionado.value = null
  baseSeleccionada.value = null
  colorARSeleccionado.value = null
}
</script>