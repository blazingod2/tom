<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
    <div class="max-w-[1200px] mx-auto px-4 font-sans text-slate-800">
      
      <header class="text-center py-16 px-5 rounded-3xl mt-6 mb-10 bg-white shadow-xl border border-blue-50 relative overflow-hidden group">
        <div class="absolute top-0 left-0 w-40 h-40 bg-blue-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
        <div class="absolute bottom-0 right-0 w-52 h-52 bg-indigo-100 rounded-full translate-x-1/3 translate-y-1/3 opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
        
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 relative z-10 tracking-tight">
          LENTES <span class="text-blue-600 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">MONOFOCALES</span>
        </h1>

        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed relative z-10">
          La solución perfecta y precisa para corregir miopía, hipermetropía o astigmatismo con una sola graduación en toda la superficie de la lente.
        </p>
        
        <div class="mt-10 flex justify-center relative z-10">
          <div class="w-7 h-12 border-2 border-blue-300 rounded-full flex justify-center p-1">
            <div class="w-1.5 h-3 bg-blue-500 rounded-full animate-bounce"></div>
          </div>
        </div>
      </header>

      <div v-if="pending" class="flex flex-col items-center justify-center py-20 text-blue-600 font-medium text-lg">
        <svg class="animate-spin -ml-1 mr-3 h-10 w-10 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Cargando materiales...
      </div>
      
      <div v-else-if="error" class="text-center py-16 px-4 bg-red-50 rounded-2xl border border-red-100 text-red-600 font-medium">
        <svg class="w-12 h-12 mx-auto mb-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        Hubo un problema al cargar la información de los materiales. Por favor, intenta de nuevo más tarde.
      </div>

      <section v-else class="py-10">
        <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="material in products"
            :key="material.id"
            :to="`/monofocales/${material.id}`"
            class="group cursor-pointer bg-white rounded-3xl border border-slate-100 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col relative p-7"
          >
            <div class="absolute top-5 right-5 bg-blue-50 text-blue-700 text-xs font-bold py-1 px-3 rounded-full border border-blue-100">
              Monofocal
            </div>

            <div class="flex-1 flex flex-col mt-4">
              <h3 class="text-xl font-bold text-slate-900 leading-tight mb-3 group-hover:text-blue-600 transition-colors pr-16">
                {{ material.nombre }}
              </h3>

              <p class="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                {{ material.tipo }}
              </p>

              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                <div class="flex flex-wrap gap-2">
                  <span
                    v-if="material.indice"
                    class="bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    Índice: {{ material.indice }}
                  </span>
                  <span class="bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-full text-xs font-medium">
                    Visión Sencilla
                  </span>
                </div>

                <span class="text-blue-600 font-semibold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0">
                  Detalles
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section v-if="!pending && !error && products.length > 0" class="bg-white rounded-3xl p-8 md:p-12 my-14 shadow-xl border border-slate-100 relative overflow-hidden">
        <div class="absolute -top-10 -right-10 w-40 h-40 bg-blue-50 rounded-full opacity-50"></div>
        <div class="absolute -bottom-10 -left-10 w-56 h-56 bg-indigo-50 rounded-full opacity-50"></div>
        
        <div class="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto relative z-10">
          <div class="flex-1">
            <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold tracking-wide mb-4">¿Por qué elegirlos?</span>
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Claridad total en <span class="text-blue-600">todo tu campo visual</span>
            </h2>

            <p class="text-slate-600 leading-relaxed mb-8 text-lg">
              Los lentes monofocales tienen el mismo poder de corrección en toda la superficie del lente. Son el estándar de oro para enfocar a una distancia específica de manera perfecta.
            </p>

            <ul class="text-slate-700 space-y-4 mb-8">
              <li class="flex items-start">
                <svg class="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                <span class="font-medium">Corrección de Miopía (excelente visión de lejos)</span>
              </li>
              <li class="flex items-start">
                <svg class="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                <span class="font-medium">Corrección de Hipermetropía (lectura nítida)</span>
              </li>
              <li class="flex items-start">
                <svg class="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                <span class="font-medium">Corrección de Astigmatismo (imágenes sin distorsión)</span>
              </li>
              <li class="flex items-start">
                <svg class="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                <span class="font-medium">Adaptación inmediata e intuitiva</span>
              </li>
            </ul>
          </div>

          <div class="flex-1 text-center w-full">
            <div class="relative inline-block w-full max-w-sm">
              <div class="aspect-square bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-full flex items-center justify-center p-8 shadow-inner border-8 border-white">
                 <img
                  src="/images/lens2.jpg"
                  alt="Lente Monofocal"
                  loading="lazy"
                  class="w-full h-auto drop-shadow-2xl transform transition-transform duration-700 hover:scale-110"
                  @error="$event.target.src='/images/placeholder-lens.png'"
                />
              </div>
              <div class="absolute bottom-4 right-0 bg-slate-900 text-white text-sm font-bold py-2.5 px-5 rounded-xl shadow-xl transform rotate-3">
                100% Precisión
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const { data, pending, error } = await useFetch('/api/materiales')

const products = computed(() => {
  return data.value?.materiales || []
})
</script>