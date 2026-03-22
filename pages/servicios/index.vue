<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
    <div class="max-w-[1200px] mx-auto px-4 font-sans text-gray-800">
      
      <div class="mb-6">
        <NuxtLink to="/" class="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-900 rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-blue-100 group">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="transform group-hover:-translate-x-1 transition-transform">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span class="font-medium">Volver al inicio</span>
        </NuxtLink>
      </div>

      <header class="text-center py-16 px-5 rounded-2xl mt-6 mb-10 bg-gradient-to-br from-blue-100 to-white shadow-lg border border-blue-100 relative overflow-hidden">
        <div class="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
        <div class="absolute bottom-0 right-0 w-40 h-40 bg-indigo-200 rounded-full translate-x-1/3 translate-y-1/3 opacity-30"></div>
        <div class="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-20"></div>
        
        <h1 class="text-4xl md:text-5xl font-bold text-blue-900 mb-4 relative z-10">
          Servicios y <span class="text-blue-600">Tratamientos Ópticos</span>
        </h1>

        <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed relative z-10">
          Excelencia en servicios ópticos con la más alta calidad y tecnología de vanguardia
        </p>
        
        <div class="mt-8 flex justify-center">
          <div class="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
            <div class="w-1 h-3 bg-blue-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </header>

      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <button 
          @click="activeTab = 'servicios'"
          :class="[
            'px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 shadow-md flex items-center gap-3',
            activeTab === 'servicios' 
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105' 
              : 'bg-white text-gray-700 hover:bg-blue-50 border border-blue-200'
          ]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 16v-4"/>
            <path d="M12 8h.01"/>
          </svg>
          Servicios Profesionales
          <span class="bg-black/10 px-2 py-0.5 rounded-full text-sm font-bold">{{ servicios.length }}</span>
        </button>
        
        <button 
          @click="activeTab = 'tratamientos'"
          :class="[
            'px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 shadow-md flex items-center gap-3',
            activeTab === 'tratamientos' 
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105' 
              : 'bg-white text-gray-700 hover:bg-blue-50 border border-blue-200'
          ]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M2 12h20"/>
            <path d="M12 2v20"/>
            <circle cx="12" cy="12" r="10"/>
          </svg>
          Tratamientos Especiales
          <span class="bg-black/10 px-2 py-0.5 rounded-full text-sm font-bold">{{ tratamientos.length }}</span>
        </button>
      </div>

      <section v-if="activeTab === 'servicios'" class="py-10 animate-fade-in">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Nuestros <span class="text-blue-600">Servicios Especializados</span>
          </h2>
          <p class="text-gray-600 text-lg max-w-2xl mx-auto">
            Más de 20 años de experiencia en servicios ópticos de precisión
          </p>
        </div>

        <div class="grid gap-6 grid-cols-1 lg:grid-cols-2">
          <div
            v-for="servicio in servicios"
            :key="servicio.id"
            class="group bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
          >
            <div :class="['h-2 w-full', getRandomGradientClass(servicio.id)]"></div>
            
            <div class="p-6">
              <div class="flex items-start gap-4 mb-4">
                <div :class="['w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0', getRandomGradientClass(servicio.id)]">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="2.5"/>
                    <path d="M12 2v2.5"/>
                    <path d="M12 19.5V22"/>
                    <path d="M22 12h-2.5"/>
                    <path d="M4.5 12H2"/>
                    <path d="M19.07 4.93l-1.77 1.77"/>
                    <path d="M6.7 17.3l-1.77 1.77"/>
                    <path d="M4.93 4.93l1.77 1.77"/>
                    <path d="M17.3 17.3l1.77 1.77"/>
                  </svg>
                </div>
                
                <div class="flex-1">
                  <span class="text-xs font-bold text-blue-600 uppercase tracking-wider">Servicio Óptico</span>
                  <h3 class="text-lg font-bold text-gray-900 leading-tight mt-1 group-hover:text-blue-700 transition-colors">
                    {{ servicio.nombre }}
                  </h3>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 mb-6">
                <span v-if="servicio.nombre.includes('URGENTE')" class="flex items-center gap-1 bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-medium border border-red-100">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  Servicio Express
                </span>
                <span v-if="servicio.nombre.includes('PRECISIÓN') || servicio.nombre.includes('ESPECIAL')" class="flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium border border-purple-100">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  Alta precisión
                </span>
                <span class="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium border border-blue-100">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                  Profesional
                </span>
              </div>

              <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <span class="text-sm text-gray-500">Precio</span>
                  <p class="text-2xl font-bold text-gray-900">${{ formatearPrecio(servicio.precio) }}</p>
                </div>
                
                <button class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow hover:shadow-md transform hover:-translate-x-1">
                  <span>Ver detalles</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section v-if="activeTab === 'tratamientos'" class="py-10 animate-fade-in">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            Tratamientos <span class="text-blue-600">Especializados</span>
          </h2>
          <p class="text-gray-600 text-lg max-w-2xl mx-auto">
            Tecnología avanzada para el cuidado y protección de tus lentes
          </p>
        </div>

        <div class="grid gap-6 grid-cols-1 md:grid-cols-2">
          <div
            v-for="tratamiento in tratamientos"
            :key="tratamiento.id"
            class="group bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden relative transform hover:-translate-y-1"
          >
            <div v-if="tratamiento.nombre.toLowerCase().includes('espejo')" class="absolute top-4 right-4 z-10">
              <span class="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold py-1 px-3 rounded-full shadow-md">
                Nuevo
              </span>
            </div>

            <div class="p-8 text-center">
              <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-100 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10z"/>
                  <path d="M12 6v6l3 2"/>
                </svg>
              </div>

              <h3 class="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                {{ tratamiento.nombre }}
              </h3>

              <div class="mb-6">
                <span class="text-sm text-gray-500 font-medium">Desde</span>
                <p class="text-3xl font-bold text-blue-600">${{ formatearPrecio(tratamiento.precio) }}</p>
              </div>

              <button class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1">
                Solicitar información
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 my-14 shadow-xl relative overflow-hidden">
        <div class="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full opacity-10"></div>
        <div class="absolute -bottom-10 -left-10 w-60 h-60 bg-white rounded-full opacity-10"></div>
        
        <div class="relative z-10 text-center text-white max-w-3xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            ¿Necesitas asesoría personalizada?
          </h2>
          <p class="text-lg md:text-xl opacity-90 mb-8">
            Nuestros expertos están listos para ayudarte a elegir el mejor servicio o tratamiento para tus necesidades.
          </p>
          <NuxtLink to="/contacto" class="bg-white text-blue-600 hover:bg-blue-50 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-flex items-center gap-3">
            Contactar a un asesor
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </NuxtLink>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Estado reactivo
const activeTab = ref('servicios')
const servicios = ref([])
const tratamientos = ref([])

// Datos de servicios
const serviciosData = [
  { id: '1', nombre: 'BISEL CR-39, HI INDEX +6.00 A -8.00 / -6.00 X', precio: '40' },
  { id: '2', nombre: 'BISEL POLY, CRISTAL +4.00 А -6.00 / -6.00 X', precio: '70' },
  { id: '3', nombre: 'MATERIAL DE CLIENTE', precio: '40' },
  { id: '4', nombre: 'BISELADO URGENTE 30 MINUTOS (EN SUCURSAL)', precio: '80' },
  { id: '5', nombre: 'BISEL ESPECIAL O FUERA DE RANGO', precio: '60' },
  { id: '6', nombre: 'BISELADO URGENTE 1 HORA', precio: '100' },
  { id: '7', nombre: 'FACETADO (ABRILLANTADO)', precio: '30' },
  { id: '8', nombre: 'CAMBIO DE FORMA', precio: '50' },
  { id: '9', nombre: 'RECORTAR PLÁSTICOS', precio: '100' },
  { id: '10', nombre: 'RANURADO', precio: '40' },
  { id: '11', nombre: 'PERFORACIÓN DE TORNILLO (COMPLETO)', precio: '200' },
  { id: '12', nombre: 'PERFORACIÓN DE GRAPA (COMPLETO)', precio: '250' },
  { id: '13', nombre: 'PERFORACIÓN VERTICAL (COMPLETO)', precio: '400' },
  { id: '14', nombre: 'MONTADO MICROMEGA (COMPLETO)', precio: '700' },
  { id: '15', nombre: 'TINTE UNIFORME Ó DESVANECIDO (HASTA TONO 3)', precio: '45' },
  { id: '16', nombre: 'TINTE SOLAR O A IGUALAR', precio: '65' },
  { id: '17', nombre: 'CAMBIO DE PLAQUETAS', precio: '20' },
  { id: '18', nombre: 'GRAPAS MARCHÓN', precio: '40' },
  { id: '19', nombre: 'REPARACIÓN', precio: '40' },
  { id: '20', nombre: 'SOLDADURA', precio: '75' },
  { id: '21', nombre: 'SOLDADURA CON REFACCIÓN', precio: '100' },
  { id: '22', nombre: 'TALLADO CR-39, HI INDEX +8.00 A -8.00/6.00X', precio: '200' },
  { id: '23', nombre: 'TALLADO POLY, CRISTAL +8.00 A -8.00/6.00X', precio: '300' },
  { id: '24', nombre: 'TALLADO ESPECIAL (PRISMAS) O FUERA DE RANGO', precio: '100' }
]

// Datos de tratamientos
const tratamientosData = [
  { id: '1', nombre: 'ANTIRRAYAS', precio: '100' },
  { id: '2', nombre: 'Antirreflejante verde o azul', precio: '500' },
  { id: '3', nombre: 'Tratamiento espejo a igualar tono', precio: '700' },
  { id: '4', nombre: 'Biselado especial (figuras y armazones tipo OAKLEY)', precio: '600' }
]

// Paleta de gradientes nativos de Tailwind
const tailwindGradients = [
  'bg-gradient-to-r from-blue-400 to-indigo-500',
  'bg-gradient-to-r from-emerald-400 to-teal-500',
  'bg-gradient-to-r from-orange-400 to-amber-500',
  'bg-gradient-to-r from-purple-400 to-pink-500',
  'bg-gradient-to-r from-rose-400 to-red-500',
  'bg-gradient-to-r from-cyan-400 to-blue-500'
]

// Obtener clase de gradiente aleatorio basado en ID para no usar estilos inline
const getRandomGradientClass = (id) => {
  const index = parseInt(id) % tailwindGradients.length
  return tailwindGradients[index]
}

// Formatear precio
const formatearPrecio = (precio) => {
  return parseFloat(precio).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

// Cargar datos al montar el componente
onMounted(() => {
  servicios.value = serviciosData
  tratamientos.value = tratamientosData
})
</script>

<style scoped>
/* Única animación custom necesaria (bounce y hover ya vienen en Tailwind) */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
</style>