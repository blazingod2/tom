<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
    <div class="max-w-[1200px] mx-auto px-4 font-sans text-slate-800">
      
      <header class="text-center py-16 px-5 rounded-3xl mt-6 mb-10 bg-white shadow-xl border border-blue-50 relative overflow-hidden group">
        <div class="absolute top-0 right-1/4 w-32 h-32 bg-blue-100 rounded-full -translate-y-1/2 opacity-50 group-hover:scale-125 transition-transform duration-700"></div>
        <div class="absolute bottom-0 left-1/4 w-48 h-48 bg-indigo-100 rounded-full translate-y-1/3 opacity-50 group-hover:scale-125 transition-transform duration-700"></div>
        
        <span class="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-slate-50 text-slate-600 font-semibold text-sm mb-4 relative z-10 border border-slate-200">
          <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
          Colección Premium
        </span>
        
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 relative z-10 tracking-tight">
          BUYES <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">OPTICAL</span>
        </h1>

        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed relative z-10">
          Explora nuestra selección exclusiva. Selecciona el producto para conocer especificaciones detalladas y cotizar.
        </p>
      </header>

      <div v-if="pending" class="flex flex-col items-center justify-center py-20 text-blue-600 font-medium text-lg">
        <svg class="animate-spin -ml-1 mr-3 h-10 w-10 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Cargando catálogo Buyes...
      </div>
      
      <div v-else-if="error" class="text-center py-16 px-4 bg-red-50 rounded-2xl border border-red-100 text-red-600 font-medium">
        <svg class="w-12 h-12 mx-auto mb-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        Hubo un problema al cargar los productos. Por favor, intenta de nuevo más tarde.
      </div>

      <section v-else class="py-10">
        <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <NuxtLink
            v-for="material in materiales"
            :key="material.id"
            :to="`/buyesoptical/${material.id}`"
            class="group relative bg-white rounded-2xl border border-slate-200 hover:border-blue-400 p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col h-full overflow-hidden z-10"
          >
            <div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-slate-800 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <h3 class="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors pr-6">
              {{ material.nombre }}
            </h3>
            
            <p class="text-blue-600 font-medium text-sm mb-6">
              {{ material.tipo }}
            </p>

            <div class="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
              
              <span class="inline-flex items-center bg-slate-50 text-slate-600 px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200 transition-colors">
                <svg class="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                {{ material.marca }}
              </span>

              <div class="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section v-if="!pending && !error && materiales.length > 0" class="mt-12 bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="text-left">
          <h2 class="text-2xl font-bold text-slate-800 mb-2">Garantía de Calidad</h2>
          <p class="text-slate-600">
            Todos los productos del catálogo Buyes Optical cumplen con los más altos estándares de resistencia y claridad visual.
          </p>
        </div>
        <div class="flex-shrink-0">
           <span class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-600 border-2 border-blue-100">
             <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
           </span>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const { data, pending, error } = await useFetch('/api/materiales3')

const materiales = computed(() => {
  return data.value?.materiales || []
})
</script>

<style scoped>
/* Manejado completamente por Tailwind CSS */
</style>