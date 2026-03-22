<template>
  <div class="max-w-4xl mx-auto p-6">
    <h1 class="text-3xl font-bold text-center mb-6">
      {{ material.nombre }}
    </h1>

    <p class="text-center text-lg text-gray-600 mb-5">
      Índice de refracción: <strong class="text-gray-800">{{ material.indice }}</strong>
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="border border-gray-300 rounded-lg p-6 shadow-sm">
        <h2 class="text-xl font-semibold mb-4">Ojo Derecho (OD)</h2>

        <label class="block text-sm font-medium text-gray-700 mb-1">Esfera</label>
        <input
          v-model.number="od.esfera"
          type="number"
          step="0.25"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />

        <label class="block text-sm font-medium text-gray-700 mb-1">Cilindro</label>
        <input
          v-model.number="od.cilindro"
          type="number"
          step="0.25"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />

        <div class="mt-3 font-semibold">
          <div v-if="od.resultado" class="bg-blue-50 p-3 rounded-md">
            <p>Serie: {{ od.resultado.nombre }}</p>
            <p class="text-blue-600">Precio: ${{ od.resultado.precio }}</p>
          </div>
          <div v-else-if="od.tocado" class="bg-gray-50 p-3 rounded-md text-gray-500">
            <p>No coincide con ninguna serie</p>
          </div>
          <div v-else class="bg-gray-50 p-3 rounded-md text-gray-400">
            <p>Ingresa valores para calcular</p>
          </div>
        </div>
      </div>

      <div class="border border-gray-300 rounded-lg p-6 shadow-sm">
        <h2 class="text-xl font-semibold mb-4">Ojo Izquierdo (OI)</h2>

        <label class="block text-sm font-medium text-gray-700 mb-1">Esfera</label>
        <input
          v-model.number="oi.esfera"
          type="number"
          step="0.25"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />

        <label class="block text-sm font-medium text-gray-700 mb-1">Cilindro</label>
        <input
          v-model.number="oi.cilindro"
          type="number"
          step="0.25"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />

        <div class="mt-3 font-semibold">
          <div v-if="oi.resultado" class="bg-blue-50 p-3 rounded-md">
            <p>Serie: {{ oi.resultado.nombre }}</p>
            <p class="text-blue-600">Precio: ${{ oi.resultado.precio }}</p>
          </div>
          <div v-else-if="oi.tocado" class="bg-gray-50 p-3 rounded-md text-gray-500">
            <p>No coincide con ninguna serie</p>
          </div>
          <div v-else class="bg-gray-50 p-3 rounded-md text-gray-400">
            <p>Ingresa valores para calcular</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="total > 0 && od.tocado && oi.tocado" class="text-center mt-8 p-6 bg-gray-100 rounded-lg">
      <h2 class="text-2xl font-bold mb-2">Total por par</h2>
      <h3 class="text-4xl font-bold text-blue-600 mb-3">${{ total }}</h3>
      <p class="text-gray-600">
        OD ${{ od.resultado?.precio || 0 }} | OI ${{ oi.resultado?.precio || 0 }}
      </p>
    </div>

    <div class="flex justify-center gap-3 mt-6">
      <button @click="calcular" class="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
        Calcular
      </button>
      <button @click="limpiar" class="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors">
        Limpiar
      </button>
    </div>

    <h2 class="text-2xl font-bold text-center mt-12 mb-4">
      Series disponibles
    </h2>
    
    <div class="overflow-x-auto">
      <table class="w-full border-collapse border border-gray-300">
        <thead class="bg-gray-100">
          <tr>
            <th class="border border-gray-300 px-4 py-2">Serie</th>
            <th class="border border-gray-300 px-4 py-2">Esfera</th>
            <th class="border border-gray-300 px-4 py-2">Cilindro</th>
            <th class="border border-gray-300 px-4 py-2">Precio</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="serie in material.series" :key="serie.nombre" class="hover:bg-gray-50">
            <td class="border border-gray-300 px-4 py-2 text-center">{{ serie.nombre }}</td>
            <td class="border border-gray-300 px-4 py-2 text-center">{{ serie.esfera }}</td>
            <td class="border border-gray-300 px-4 py-2 text-center">{{ serie.cilindro }}</td>
            <td class="border border-gray-300 px-4 py-2 text-center">${{ serie.precio }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from "vue"

const props = defineProps({
  material: Object
})

const od = reactive({
  esfera: 0,
  cilindro: 0,
  resultado: null,
  tocado: false
})

const oi = reactive({
  esfera: 0,
  cilindro: 0,
  resultado: null,
  tocado: false
})

const total = ref(0)

const buscarSerie = (esfera, cilindro) => {
  const e = Number(esfera)
  // Usamos Math.abs para el cilindro como en tu otro código, suele ser lo correcto en lentes
  const c = Math.abs(Number(cilindro))

  for (const serie of props.material.series) {
    if (!serie.esfera || !serie.cilindro) continue

    try {
      const [esfA, esfB] = serie.esfera.split(" a ").map(v => parseFloat(v.replace("+", "")))
      const [cilA, cilB] = serie.cilindro.split(" a ").map(v => parseFloat(v.replace("+", "")))

      const esfMin = Math.min(esfA, esfB)
      const esfMax = Math.max(esfA, esfB)
      const cilMin = Math.min(cilA, cilB)
      const cilMax = Math.max(cilA, cilB)

      if (e >= esfMin && e <= esfMax && c >= cilMin && c <= cilMax) {
        return serie // Ahora sí retorna la serie correcta
      }
    } catch (error) {
      console.error('Error procesando rango:', error)
    }
  }
  return null
}

const actualizarTotal = () => {
  if (od.tocado) {
    od.resultado = buscarSerie(od.esfera, od.cilindro)
  }
  
  if (oi.tocado) {
    oi.resultado = buscarSerie(oi.esfera, oi.cilindro)
  }
  
  if (od.resultado && oi.resultado && od.tocado && oi.tocado) {
    total.value = od.resultado.precio + oi.resultado.precio
  } else {
    total.value = 0
  }
}

watch(
  () => [od.esfera, od.cilindro],
  () => {
    if (od.tocado) actualizarTotal()
  }
)

watch(
  () => [oi.esfera, oi.cilindro],
  () => {
    if (oi.tocado) actualizarTotal()
  }
)

watch(
  () => od.esfera,
  (newVal, oldVal) => {
    if (newVal !== oldVal && !od.tocado) od.tocado = true
  }
)

watch(
  () => od.cilindro,
  (newVal, oldVal) => {
    if (newVal !== oldVal && !od.tocado) od.tocado = true
  }
)

watch(
  () => oi.esfera,
  (newVal, oldVal) => {
    if (newVal !== oldVal && !oi.tocado) oi.tocado = true
  }
)

watch(
  () => oi.cilindro,
  (newVal, oldVal) => {
    if (newVal !== oldVal && !oi.tocado) oi.tocado = true
  }
)

const calcular = () => {
  if (!od.tocado && (od.esfera !== 0 || od.cilindro !== 0)) od.tocado = true
  if (!oi.tocado && (oi.esfera !== 0 || oi.cilindro !== 0)) oi.tocado = true
  actualizarTotal()
}

const limpiar = () => {
  od.esfera = 0
  od.cilindro = 0
  oi.esfera = 0
  oi.cilindro = 0
  od.resultado = null
  oi.resultado = null
  od.tocado = false
  oi.tocado = false
  total.value = 0
}
</script>