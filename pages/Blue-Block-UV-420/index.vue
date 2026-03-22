<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
    <div class="max-w-[1200px] mx-auto px-4 font-sans text-gray-800">
      
      <header class="text-center py-16 px-5 rounded-2xl mt-6 mb-10 bg-gradient-to-br from-blue-100 to-white shadow-lg border border-blue-100 relative overflow-hidden">
        <div class="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
        <div class="absolute bottom-0 right-0 w-40 h-40 bg-indigo-200 rounded-full translate-x-1/3 translate-y-1/3 opacity-30"></div>
        
        <h1 class="text-4xl md:text-5xl font-bold text-blue-900 mb-4 relative z-10">
          BLUE BLOCK <span class="text-blue-600">UV 420</span>
        </h1>

        <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed relative z-10">
          Protección contra luz azul con tecnología avanzada para reducir la fatiga visual.
        </p>
        
        <div class="mt-8 flex justify-center">
          <div class="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
            <div class="w-1 h-3 bg-blue-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </header>

      <div v-if="pending" class="text-center py-10 text-blue-600 font-medium">
        Cargando materiales...
      </div>
      <div v-else-if="error" class="text-center py-10 text-red-500 font-medium">
        Hubo un problema al cargar la información.
      </div>

      <section v-else class="py-10">
        <div class="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="material in materiales"
            :key="material.id"
            :to="`/blue-block-uv-420/${material.id}`"
            class="cursor-pointer bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden group transform hover:-translate-y-2 block"
          >
            <div class="relative h-52 overflow-hidden">
              <img
                :src="`/img/blueblock/cuadro${material.id}.jpg`"
                :alt="`Lente ${material.nombre}`"
                loading="eager"
                fetchpriority="high"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div class="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end justify-start p-5 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span class="text-white font-semibold text-lg flex items-center">
                  Ver detalles
                  <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </div>
              
              <div class="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold py-1 px-3 rounded-full shadow-md">
                UV420
              </div>
            </div>

            <div class="p-6">
              <h3 class="text-lg font-bold text-blue-900 leading-tight mb-3 group-hover:text-blue-700 transition-colors">
                {{ material.nombre }}
              </h3>

              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                {{ material.tipo }}
              </p>

              <div class="flex flex-wrap gap-2">
                <span
                  v-if="material.indice"
                  class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium transition-colors hover:bg-blue-200"
                >
                  Índice: {{ material.indice }}
                </span>
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium transition-colors hover:bg-blue-200">
                  Blue Block
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 my-14 shadow-lg border border-blue-100 relative overflow-hidden">
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-blue-200 rounded-full opacity-20"></div>
        <div class="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-200 rounded-full opacity-20"></div>
        
        <div class="flex flex-col md:flex-row items-center gap-10 max-w-4xl mx-auto relative z-10">
          <div class="flex-1">
            <h2 class="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
              Protección <span class="text-blue-600">UV420</span>: Tecnología Avanzada
            </h2>

            <p class="text-gray-700 leading-relaxed mb-6">
              Nuestros lentes con tecnología Blue Block UV420 filtran selectivamente la luz azul-violeta 
              nociva (415–455 nm), permitiendo el paso de la luz azul-turquesa beneficiosa.
            </p>

            <ul class="text-gray-700 space-y-3 mb-6">
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Reducción de fatiga visual digital</span>
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Protección contra luz azul artificial</span>
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Filtrado UV hasta 420 nm</span>
              </li>
              <li class="flex items-start">
                <svg class="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <span>Materiales de alta calidad y durabilidad</span>
              </li>
            </ul>
            
            <button class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg">
              Más información
            </button>
          </div>

          <div class="flex-1 text-center">
            <div class="relative inline-block">
              <img
                src="/images/lens.png"
                alt="Tecnología Blue Block"
                loading="eager"
                class="rounded-2xl shadow-xl max-w-full transform transition-transform duration-500 hover:scale-105"
              />
              <div class="absolute -bottom-4 -right-4 bg-blue-600 text-white text-sm font-bold py-2 px-4 rounded-lg shadow-lg">
                UV420 Protection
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

// Si usas Nuxt 3, useFetch es asíncrono.
const { data, pending, error } = await useFetch('/api/materiales4')

const materiales = computed(() => {
  return data.value?.materiales || []
})
</script>