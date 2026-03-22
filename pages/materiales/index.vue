<template>
  <div v-once class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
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

      <header class="text-center py-12 md:py-16 px-5 rounded-2xl mt-6 mb-10 bg-gradient-to-br from-blue-100 to-white shadow-lg border border-blue-100 relative overflow-hidden">
        <div class="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
        <div class="absolute bottom-0 right-0 w-40 h-40 bg-indigo-200 rounded-full translate-x-1/3 translate-y-1/3 opacity-30"></div>
        
        <h1 class="text-3xl md:text-5xl font-bold text-blue-900 mb-4 relative z-10">
          Conoce nuestros <span class="text-blue-600">materiales</span>
        </h1>

        <p class="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed relative z-10">
          Descubre nuestra amplia gama de lentes de alta calidad, diseñados para ofrecer la mejor experiencia visual 
          con tecnología avanzada y materiales premium.
        </p>
        
        <div class="mt-8 flex justify-center relative z-10">
          <div class="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
            <div class="w-1 h-3 bg-blue-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </header>

      <section class="py-6 md:py-10">
        <div class="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2">
          
          <NuxtLink to="/monofocales" class="group bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 block">
            <div class="relative h-48 md:h-64 overflow-hidden bg-gray-100">
              <img 
                src="/images/monofocales.jpg" 
                alt="Materiales monofocales" 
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
                Premium
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-blue-900 leading-tight mb-3 group-hover:text-blue-700 transition-colors">
                MATERIALES NUEVOS TERMINADOS
              </h3>
              <div class="flex flex-wrap gap-2">
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Monofocal</span>
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Alta definición</span>
              </div>
            </div>
          </NuxtLink>

          <NuxtLink to="/terminados" class="group bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 block">
            <div class="relative h-48 md:h-64 overflow-hidden bg-gray-100">
              <img 
                src="/images/terminados.jpg" 
                alt="Terminados multifocales" 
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
                Multifocal
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-blue-900 leading-tight mb-3 group-hover:text-blue-700 transition-colors">
                TERMINADOS
              </h3>
              <div class="flex flex-wrap gap-2">
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Monofocal</span>
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Progresivo</span>
              </div>
            </div>
          </NuxtLink>

          <NuxtLink to="/buyesoptical" class="group bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 block">
            <div class="relative h-48 md:h-64 overflow-hidden bg-gray-100">
              <img 
                src="/images/buyesoptical.jpg" 
                alt="Buyes Optical" 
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
                Exclusivo
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-blue-900 leading-tight mb-3 group-hover:text-blue-700 transition-colors">
                MATERIALES BUYES OPTICAL
              </h3>
            </div>
          </NuxtLink>

          <NuxtLink to="/Blue-Block-UV-420" class="group bg-white rounded-2xl border border-gray-200 hover:border-blue-300 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 block">
            <div class="relative h-48 md:h-64 overflow-hidden bg-gray-100">
              <img 
                src="/images/Blue-Block-UV-420.jpg" 
                alt="Blue Block UV 420" 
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
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-blue-900 leading-tight mb-3 group-hover:text-blue-700 transition-colors">
                TERMINADOS CON PROTECCION BLUE BLOCK UV 420
              </h3>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-12 my-8 md:my-14 shadow-lg border border-blue-100 relative overflow-hidden">
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-blue-200 rounded-full opacity-20"></div>
        <div class="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-200 rounded-full opacity-20"></div>
        
        <div class="flex flex-col md:flex-row items-center gap-8 md:gap-10 max-w-4xl mx-auto relative z-10">
          <div class="flex-1 text-center order-2 md:order-1">
            <div class="relative inline-block bg-gray-100 rounded-2xl">
              <img
                src="/images/indi.jpg"
                alt="Guía de índice de refracción para lentes"
                fetchpriority="high"
                class="rounded-2xl shadow-xl max-w-full transform transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          <div class="flex-1 order-1 md:order-2">
            <h2 class="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
              Guía de <span class="text-blue-600">Índice de Refracción</span>
            </h2>
            <p class="text-gray-700 leading-relaxed mb-6">
              El índice de refracción determina el grosor y la estética de tus lentes. 
              Un índice más alto significa lentes más delgados y ligeros.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '#imports' // Opcional dependiendo de tu auto-import en Nuxt

useHead({
  link: [
    { rel: 'preload', as: 'image', href: '/images/monofocales.jpg' },
    { rel: 'preload', as: 'image', href: '/images/terminados.jpg' },
    { rel: 'preload', as: 'image', href: '/images/buyesoptical.jpg' },
    { rel: 'preload', as: 'image', href: '/images/Blue-Block-UV-420.jpg' },
    { rel: 'preload', as: 'image', href: '/images/indi.jpg' }
  ]
})
</script>