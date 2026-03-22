<template>
  <header class="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-100">
    <div class="py-3 md:py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        
        <div class="flex items-center gap-8 lg:gap-12">
          <NuxtLink to="/" class="flex items-center group">
            <img 
              src="/images/logo.png" 
              alt="Optic Lens" 
              class="h-16 sm:h-20 lg:h-24 w-auto drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
            >
          </NuxtLink>

          <nav class="hidden lg:block">
            <ul class="flex items-center gap-8">
              <li>
                <NuxtLink to="/" class="text-slate-600 font-medium hover:text-cyan-700 transition-colors relative group py-2">
                  Inicio
                  <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-700 transition-all duration-300 group-hover:w-full"></span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/materiales" class="text-slate-600 font-medium hover:text-cyan-700 transition-colors relative group py-2">
                  Cotizador de lentes
                  <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-700 transition-all duration-300 group-hover:w-full"></span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/servicios" class="text-slate-600 font-medium hover:text-cyan-700 transition-colors relative group py-2">
                  Servicios
                  <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-700 transition-all duration-300 group-hover:w-full"></span>
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>

        <div class="flex items-center gap-4">
          <NuxtLink 
            to="/politicas" 
            class="flex items-center justify-center gap-2 bg-white text-cyan-700 border-2 border-cyan-700 hover:bg-cyan-700 hover:text-white font-medium py-2 px-3 lg:px-5 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            <Icon name="mdi:file-document-outline" size="20" />
            <span class="hidden md:inline">Políticas</span>
          </NuxtLink>
          
          <button 
            class="lg:hidden p-2 text-slate-600 hover:text-cyan-700 transition-colors focus:outline-none" 
            @click="toggleMobileMenu"
            aria-label="Alternar menú"
          >
            <Icon :name="mobileMenuOpen ? 'mdi:close' : 'mdi:menu'" size="28" />
          </button>
        </div>
      </div>
    </div>

    <div 
      class="lg:hidden fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out overflow-y-auto"
      :class="mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'"
      style="top: 88px;" >
      <nav class="p-6">
        <ul class="flex flex-col gap-6">
          <li>
            <NuxtLink 
              to="/" 
              class="block text-xl font-medium text-slate-800 border-b border-slate-100 pb-4 hover:text-cyan-700 transition-colors"
              @click="mobileMenuOpen = false"
            >
              Inicio
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              to="/materiales" 
              class="block text-xl font-medium text-slate-800 border-b border-slate-100 pb-4 hover:text-cyan-700 transition-colors"
              @click="mobileMenuOpen = false"
            >
              Cotizador de lentes
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              to="/servicios" 
              class="block text-xl font-medium text-slate-800 border-b border-slate-100 pb-4 hover:text-cyan-700 transition-colors"
              @click="mobileMenuOpen = false"
            >
              Servicios
            </NuxtLink>
          </li>
          <li class="mt-4">
            <NuxtLink 
              to="/politicas" 
              class="flex items-center justify-center gap-3 w-full bg-cyan-50 text-cyan-700 border-2 border-cyan-700 hover:bg-cyan-700 hover:text-white font-medium py-4 rounded-xl transition-all duration-300"
              @click="mobileMenuOpen = false"
            >
              <Icon name="mdi:file-document-outline" size="24" />
              <span>Ver Políticas</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const mobileMenuOpen = ref(false)
const route = useRoute()

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  
  // Opcional: Bloquear el scroll del body cuando el menú móvil está abierto
  if (mobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// Asegurarse de cerrar el menú si la ruta cambia (por ejemplo, si navegan hacia atrás)
watch(() => route.path, () => {
  mobileMenuOpen.value = false
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* ¡Ya no necesitas CSS aquí! Tailwind se encarga de todo. 
   La pseudoclase para el enlace activo de Vue Router se puede manejar 
   configurando Nuxt, pero si necesitas forzar el subrayado en la ruta activa,
   puedes dejar esta pequeña regla: */

.router-link-exact-active span {
  width: 100% !important;
}
</style>