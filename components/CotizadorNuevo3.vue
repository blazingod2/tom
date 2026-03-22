<template>
  <div class="max-w-5xl mx-auto p-6">
    <h1 class="text-3xl font-bold text-center mb-2 text-gray-800">
      {{ material.nombre }}
    </h1>
    <p class="text-center text-lg text-gray-600 mb-8 font-medium">
      {{ material.marca }}
    </p>
    
    <div v-if="material.categoria === 'easyfit'" class="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
      <h2 class="text-xl font-bold text-gray-800 mb-5 pb-2 border-b-2 border-blue-500">
        Easyfit - Selecciona las opciones
      </h2>
      
      <div class="mb-5">
        <label class="block text-sm font-semibold text-gray-700 mb-2">Modelo:</label>
        <select 
          v-model="easyfitModeloSeleccionado" 
          @change="cambiarModeloEasyfit"
          class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option :value="null">Selecciona un modelo</option>
          <option v-for="serie in material.series" :key="serie.nombre" :value="serie">
            {{ serie.nombre }}
          </option>
        </select>
      </div>
      
      <div v-if="easyfitModeloSeleccionado" class="space-y-6">
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-wrap gap-4 text-sm text-gray-700">
          <p v-if="easyfitModeloSeleccionado.tipo"><strong class="text-gray-900">Tipo:</strong> {{ easyfitModeloSeleccionado.tipo }}</p>
          <p v-if="easyfitModeloSeleccionado.indice"><strong class="text-gray-900">Índice:</strong> {{ easyfitModeloSeleccionado.indice }}</p>
          <p v-if="easyfitModeloSeleccionado.base"><strong class="text-gray-900">Base:</strong> {{ easyfitModeloSeleccionado.base }}</p>
          <p v-if="easyfitModeloSeleccionado.add"><strong class="text-gray-900">Add:</strong> {{ easyfitModeloSeleccionado.add }}</p>
        </div>
        
        <div v-if="easyfitModeloSeleccionado.tratamientos" class="mb-5">
          <label class="block text-sm font-semibold text-gray-700 mb-2">Tratamiento:</label>
          <select 
            v-model="tratamientoSeleccionado"
            class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Selecciona un tratamiento</option>
            <option 
              v-for="(precio, tratamiento) in easyfitModeloSeleccionado.tratamientos" 
              :key="tratamiento" 
              :value="tratamiento"
            >
              {{ tratamiento }} - ${{ precio }}
            </option>
          </select>
        </div>
        
        <div v-if="easyfitModeloSeleccionado.opciones" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Rango de esfera:</label>
            <select 
              v-model="opcionEsferaSeleccionada" 
              @change="actualizarTratamientosPorEsfera"
              class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option :value="null">Selecciona un rango</option>
              <option 
                v-for="(opcion, index) in easyfitModeloSeleccionado.opciones" 
                :key="index" 
                :value="index"
              >
                Esfera: {{ opcion.esfera }} | Add: {{ opcion.add }}
              </option>
            </select>
          </div>
          
          <div v-if="opcionEsferaSeleccionada !== null && tratamientosPorEsfera">
            <label class="block text-sm font-semibold text-gray-700 mb-2">Tratamiento:</label>
            <select 
              v-model="tratamientoSeleccionado"
              class="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">Selecciona un tratamiento</option>
              <option 
                v-for="(precio, tratamiento) in tratamientosPorEsfera" 
                :key="tratamiento" 
                :value="tratamiento"
              >
                {{ tratamiento }} - ${{ precio }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else>
      <div v-if="tieneVariosTipos" class="flex justify-center gap-8 mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <label class="flex items-center gap-2 cursor-pointer text-lg text-gray-700 hover:text-blue-600 transition-colors">
          <input 
            type="radio" 
            v-model="tipoSeleccionado" 
            value="Monofocal"
            class="w-5 h-5 text-blue-600 focus:ring-blue-500"
          /> Monofocal
        </label>
        <label class="flex items-center gap-2 cursor-pointer text-lg text-gray-700 hover:text-blue-600 transition-colors">
          <input 
            type="radio" 
            v-model="tipoSeleccionado" 
            value="Progresivo"
            class="w-5 h-5 text-blue-600 focus:ring-blue-500"
          /> Progresivo
        </label>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div class="border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
          <h2 class="text-xl font-bold text-blue-600 mb-5 pb-2 border-b-2 border-blue-100">Ojo Derecho (OD)</h2>
          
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
      
      <div v-if="tipoSeleccionado === 'Progresivo'" class="flex justify-center mb-8">
        <div class="w-full md:w-1/3 border border-purple-200 bg-purple-50 rounded-xl p-6 shadow-sm">
          <label class="block text-center text-sm font-bold text-purple-700 mb-2">Adición (ADD)</label>
          <input 
            v-model.number="add" 
            type="number" 
            step="0.25" 
            placeholder="Ej: 2.00"
            class="w-full px-4 py-3 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-center"
          />
        </div>
      </div>
    </div>
    
    <div v-if="total > 0 && !esEasyfit" class="text-center my-8 p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold mb-2">Total por par</h2>
      <h3 class="text-5xl font-extrabold mb-4">${{ total }}</h3>
      <p class="text-lg opacity-90">
        OD ${{ serieEncontradaOD?.precio || 0 }} | OI ${{ serieEncontradaOI?.precio || 0 }}
      </p>
    </div>
    
    <div v-if="totalEasyfit > 0 && esEasyfit" class="text-center my-8 p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold mb-2">Total por pieza</h2>
      <h3 class="text-5xl font-extrabold mb-4">${{ totalEasyfit }}</h3>
    </div>
    
    <div class="flex justify-center gap-4 my-8">
      <button 
        @click="limpiar"
        class="px-8 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 hover:-translate-y-0.5 hover:shadow-lg transition-all"
      >
        Limpiar
      </button>
    </div>
    
    <template v-if="!esEasyfit">
      <h2 class="text-2xl font-bold text-center mt-12 mb-6 text-gray-800">
        Series disponibles - {{ tipoSeleccionado }}
      </h2>
      <div class="overflow-x-auto rounded-xl shadow-sm border border-gray-200 mb-8">
        <table class="w-full text-left border-collapse bg-white">
          <thead class="bg-gray-100 text-gray-700">
            <tr>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Serie</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Esfera</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Cilindro</th>
              <th v-if="tipoSeleccionado === 'Progresivo'" class="border-b border-gray-200 px-6 py-4 font-semibold text-center">ADD</th>
              <th class="border-b border-gray-200 px-6 py-4 font-semibold text-center">Precio</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="(serie, index) in seriesFiltradas" 
              :key="index"
              :class="[
                'hover:bg-gray-50 transition-colors',
                (serie.nombre === serieEncontradaOD?.nombre || serie.nombre === serieEncontradaOI?.nombre) 
                  ? 'bg-blue-50' : ''
              ]"
            >
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-800 font-medium">{{ serie.nombre }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.esfera || '-' }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.cilindro || '-' }}</td>
              <td v-if="tipoSeleccionado === 'Progresivo'" class="border-b border-gray-100 px-6 py-4 text-center text-gray-600">{{ serie.add || '-' }}</td>
              <td class="border-b border-gray-100 px-6 py-4 text-center text-green-600 font-bold">${{ serie.precio }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch } from "vue"

const props = defineProps({
  material: {
    type: Object,
    required: true,
    default: () => ({ series: [], nombre: '', marca: '', categoria: '' })
  }
})

// Estados para entrada de datos
const od = reactive({ esfera: null, cilindro: null })
const oi = reactive({ esfera: null, cilindro: null })
const add = ref(null)
const tipoSeleccionado = ref("Monofocal")

// Estados para resultados
const serieEncontradaOD = ref(null)
const serieEncontradaOI = ref(null)
const total = ref(0)

// Estados para Easyfit
const easyfitModeloSeleccionado = ref(null)
const tratamientoSeleccionado = ref("")
const opcionEsferaSeleccionada = ref(null)
const tratamientosPorEsfera = ref(null)
const totalEasyfit = ref(0)

// Computed
const esEasyfit = computed(() => props.material.categoria === 'easyfit')

const tieneVariosTipos = computed(() => {
  if (!props.material.series) return false
  const tipos = new Set(props.material.series.map(s => s.tipo))
  return tipos.size > 1 && tipos.has('Monofocal') && tipos.has('Progresivo')
})

const seriesFiltradas = computed(() => {
  if (!props.material.series) return []
  
  let filtradas = props.material.series
  
  // Filtrar por tipo si aplica
  if (tieneVariosTipos.value) {
    filtradas = filtradas.filter(s => s.tipo === tipoSeleccionado.value)
  }
  
  return filtradas
})

// Métodos de Cálculo
const calcular = () => {
  if (esEasyfit.value) return
  
  serieEncontradaOD.value = buscarSerie(od.esfera, od.cilindro, add.value)
  serieEncontradaOI.value = buscarSerie(oi.esfera, oi.cilindro, add.value)
  
  if (serieEncontradaOD.value && serieEncontradaOI.value) {
    total.value = serieEncontradaOD.value.precio + serieEncontradaOI.value.precio
  } else {
    total.value = 0
  }
}

const buscarSerie = (esfera, cilindro, addValue = null) => {
  if (esfera === null || cilindro === null || isNaN(esfera) || isNaN(cilindro)) {
    return null
  }
  
  const e = Number(esfera)
  const c = Math.abs(Number(cilindro)) // Usamos valor absoluto para cilindro
  
  for (const serie of seriesFiltradas.value) {
    if (!serie.esfera || !serie.cilindro) continue
    
    try {
      // Verificar ADD para progresivos
      if (tipoSeleccionado.value === 'Progresivo' && serie.add) {
        if (addValue === null || isNaN(addValue)) continue
        
        const addRango = parseRango(serie.add)
        if (addValue < addRango.min || addValue > addRango.max) continue
      }
      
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

const parseRango = (str) => {
  if (!str) return { min: 0, max: 0 }
  
  if (str.includes(' a ')) {
    const parts = str.split(' a ').map(v => parseFloat(v.replace('+', '')))
    return {
      min: Math.min(parts[0], parts[1]),
      max: Math.max(parts[0], parts[1])
    }
  } 
  else {
    const val = parseFloat(str.replace('+', ''))
    return { min: val, max: val }
  }
}

// Métodos para Easyfit
const cambiarModeloEasyfit = () => {
  tratamientoSeleccionado.value = ""
  opcionEsferaSeleccionada.value = null
  tratamientosPorEsfera.value = null
  totalEasyfit.value = 0
}

const actualizarTratamientosPorEsfera = () => {
  if (opcionEsferaSeleccionada.value !== null && easyfitModeloSeleccionado.value?.opciones) {
    const opcion = easyfitModeloSeleccionado.value.opciones[opcionEsferaSeleccionada.value]
    tratamientosPorEsfera.value = opcion.tratamientos
    tratamientoSeleccionado.value = ""
    totalEasyfit.value = 0
  }
}

const calcularEasyfit = () => {
  if (!tratamientoSeleccionado.value) {
    totalEasyfit.value = 0
    return
  }
  
  if (easyfitModeloSeleccionado.value?.tratamientos) {
    totalEasyfit.value = easyfitModeloSeleccionado.value.tratamientos[tratamientoSeleccionado.value]
  } else if (opcionEsferaSeleccionada.value !== null && tratamientosPorEsfera.value) {
    totalEasyfit.value = tratamientosPorEsfera.value[tratamientoSeleccionado.value]
  }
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
  
  easyfitModeloSeleccionado.value = null
  tratamientoSeleccionado.value = ""
  opcionEsferaSeleccionada.value = null
  tratamientosPorEsfera.value = null
  totalEasyfit.value = 0
}

const limpiarResultados = () => {
  serieEncontradaOD.value = null
  serieEncontradaOI.value = null
  total.value = 0
}

// ==========================================
// WATCHERS PARA CÁLCULO AUTOMÁTICO
// ==========================================

// Vigila los cambios en Esfera, Cilindro (OD/OI) y Add
watch(
  [() => od.esfera, () => od.cilindro, () => oi.esfera, () => oi.cilindro, add],
  () => {
    calcular()
  },
  { deep: true }
)

// Vigila el cambio entre Monofocal/Progresivo
watch(tipoSeleccionado, () => {
  limpiarResultados()
  calcular()
})

// Vigila cambios en Easyfit (Tratamiento seleccionado)
watch(tratamientoSeleccionado, () => {
  calcularEasyfit()
})
</script>