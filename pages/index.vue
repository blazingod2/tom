<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
    <section class="hero">
      <div class="carousel" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
        <div class="carousel-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
          <div class="slide" v-for="(slide, i) in carouselSlides" :key="i">
            
            <picture>
              <source media="(max-width: 768px)" :srcset="slide.mobile">
              <img 
                :src="slide.desktop" 
                :alt="'Imagen promocional ' + (i + 1)" 
                :loading="i === 0 ? 'eager' : 'lazy'"
                :fetchpriority="i === 0 ? 'high' : 'auto'"
              />
            </picture>

            <div class="slide-overlay"></div>
            <div class="slide-content" v-if="i === 0">
              <h1>Calidad Óptica Profesional</h1>
              <p>Más de 20 años de experiencia cuidando tu visión</p>
            </div>
            <div class="slide-content" v-if="i === 1">
              <h1>Tecnología de Punta</h1>
              <p>Los mejores materiales y tratamientos para tus lentes</p>
            </div>
            <div class="slide-content" v-if="i === 2">
              <h1>Atención Personalizada</h1>
              <p>Asesoría experta para encontrar la solución perfecta</p>
            </div>
          </div>
        </div>

        <button class="carousel-btn left" @click="prevSlide" aria-label="Anterior">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button class="carousel-btn right" @click="nextSlide" aria-label="Siguiente">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        <div class="carousel-indicators">
          <button 
            v-for="(_, i) in carouselSlides" 
            :key="i"
            :class="['indicator', { active: currentSlide === i }]"
            @click="currentSlide = i"
            :aria-label="'Ir a imagen ' + (i + 1)"
          ></button>
        </div>
      </div>
    </section>

    <section class="py-20 px-4 md:px-8">
      <div class="container mx-auto max-w-7xl">
        <div class="text-center mb-16">
          <span class="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-sm font-bold text-blue-700 uppercase tracking-wider mb-4">Lo que ofrecemos</span>
          <h2 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Nuestros Servicios Especializados</h2>
          <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">Soluciones completas para tu salud visual con la más alta calidad y atención al detalle.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="(service, index) in services" :key="index" class="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden relative p-8">
            <div class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
            
            <div class="w-20 h-20 mb-8 rounded-2xl bg-blue-50 flex items-center justify-center transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
              <span class="text-4xl drop-shadow-sm">{{ service.icon }}</span>
            </div>
            
            <h3 class="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{{ service.title }}</h3>
            <p class="text-slate-600 leading-relaxed mb-8">{{ service.description }}</p>
            
            <div class="w-12 h-1 bg-blue-100 rounded-full group-hover:w-24 group-hover:bg-blue-500 transition-all duration-500"></div>
            
            <div class="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none"></div>
          </div>
        </div>
        
        <div class="text-center mt-16">
          <button @click="verMasServicios" class="inline-flex items-center justify-center gap-3 bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-600 hover:text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-sm hover:shadow-lg transform hover:-translate-y-1 group">
            <span>Descubrir todos los servicios</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="transform group-hover:translate-x-1 transition-transform">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <section class="py-20 px-4 md:px-8 bg-white border-y border-slate-100">
      <div class="container mx-auto max-w-7xl">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div class="group text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors duration-300">
            <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <span class="text-white drop-shadow-md">🔬</span>
            </div>
            <h4 class="text-xl font-bold text-slate-900 mb-3">Tecnología Avanzada</h4>
            <p class="text-slate-600 leading-relaxed">Equipamiento de última generación para resultados precisos.</p>
          </div>
          
          <div class="group text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors duration-300">
            <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
              <span class="text-white drop-shadow-md">⭐</span>
            </div>
            <h4 class="text-xl font-bold text-slate-900 mb-3">Calidad Garantizada</h4>
            <p class="text-slate-600 leading-relaxed">Materiales certificados y procesos de control estrictos.</p>
          </div>
          
          <div class="group text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors duration-300">
            <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <span class="text-white drop-shadow-md">⏰</span>
            </div>
            <h4 class="text-xl font-bold text-slate-900 mb-3">Entregas a Tiempo</h4>
            <p class="text-slate-600 leading-relaxed">Cumplimos con los plazos acordados para tu comodidad.</p>
          </div>
          
          <div class="group text-center p-6 rounded-3xl hover:bg-slate-50 transition-colors duration-300">
            <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
              <span class="text-white drop-shadow-md">✨</span>
            </div>
            <h4 class="text-xl font-bold text-slate-900 mb-3">Acabados Perfectos</h4>
            <p class="text-slate-600 leading-relaxed">Detalles y terminaciones impecables en cada trabajo.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="relative py-24 px-4 overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700">
      <div class="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <div class="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div class="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
      
      <div class="container mx-auto max-w-5xl relative z-10 text-center">
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-sm">¿Necesitas lentes nuevos?</h2>
        <p class="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto font-light">Cotiza en línea y obtén los mejores precios en lentes y micas con la calidad que nos respalda.</p>
        
        <div class="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 mb-12">
          <div class="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-white shadow-lg">
            <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            <span class="font-medium">Precios competitivos</span>
          </div>
          <div class="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-white shadow-lg">
            <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            <span class="font-medium">Asesoría personalizada</span>
          </div>
          <div class="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-white shadow-lg">
            <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            <span class="font-medium">Materiales de calidad</span>
          </div>
        </div>
        
        <button @click="irACotizador" class="group inline-flex items-center justify-center gap-3 bg-white text-blue-700 hover:bg-blue-50 font-bold py-5 px-12 rounded-full text-xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 focus:ring-4 focus:ring-white/30 outline-none">
          <span>Cotizar Ahora</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="transform group-hover:translate-x-1.5 transition-transform duration-300">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const services = [
  {
    icon: '👓',
    title: 'Biselado Profesional',
    description: 'Servicio de biselado de alta precisión para todo tipo de lentes y armazones con acabados impecables.'
  },
  {
    icon: '🔧',
    title: 'Soldadura y Reparación',
    description: 'Reparamos y soldamos tus armazones favoritos con materiales de primera calidad para extender su vida útil.'
  },
  {
    icon: '⚡',
    title: 'Tratamientos Especiales',
    description: 'Aplicamos tratamientos antirreflejantes, fotocromáticos, blue block y más, para proteger tu visión.'
  }
]

// Estructuramos las imágenes en pares
const carouselSlides = [
  { desktop: '/images/carrusel1.jpg', mobile: '/images/celular1.jpg' },
  { desktop: '/images/carrusel2.jpg', mobile: '/images/celular2.jpg' },
  { desktop: '/images/carrusel3.jpg', mobile: '/images/celular3.jpg' }
]

const currentSlide = ref(0)
let autoPlayInterval = null

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % carouselSlides.length
}

const prevSlide = () => {
  currentSlide.value = currentSlide.value === 0 ? carouselSlides.length - 1 : currentSlide.value - 1
}

const startAutoPlay = () => {
  stopAutoPlay()
  autoPlayInterval = setInterval(nextSlide, 6000)
}

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
}

const irACotizador = () => router.push('/materiales')
const verMasServicios = () => router.push('/servicios')

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style scoped>
/* ============================= */
/* ESTILOS CARRUSEL CORREGIDOS   */
/* ============================= */
.hero {
  position: relative;
  width: 100%;
  background: #0b1a33;
}

.carousel {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.carousel-track {
  display: flex;
  width: 100%;
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.slide {
  min-width: 100%;
  position: relative;
}

/* Ajustes CSS para soportar la etiqueta <picture> */
.slide picture {
  display: block;
  width: 100%;
}

.slide img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover; /* Evita que las imágenes se deformen */
}

.slide-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(11, 26, 51, 0.7) 0%, rgba(0, 119, 255, 0.3) 100%);
  pointer-events: none;
}

.slide-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
  width: 80%;
  max-width: 800px;
  animation: fadeInUp 1s ease;
}

.slide-content h1 {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.slide-content p {
  font-size: 1.3rem;
  opacity: 0.95;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate(-50%, 20%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}

.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.carousel-btn:hover {
  background: #0077ff;
  border-color: #0077ff;
  transform: translateY(-50%) scale(1.1);
}

.carousel-btn.left {
  left: 30px;
}

.carousel-btn.right {
  right: 30px;
}

.carousel-indicators {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 10;
}

.indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.indicator:hover {
  background: rgba(255, 255, 255, 0.8);
  transform: scale(1.2);
}

.indicator.active {
  background: #0077ff;
  transform: scale(1.3);
  border-color: white;
}

@media (max-width: 768px) {
  .slide-content h1 { font-size: 2.5rem; }
  .slide-content p { font-size: 1.1rem; }
  .carousel-btn { width: 40px; height: 40px; }
  .carousel-btn.left { left: 15px; }
  .carousel-btn.right { right: 15px; }
}

@media (max-width: 480px) {
  .slide-content h1 { font-size: 1.8rem; }
  .slide-content p { font-size: 1rem; }
  .carousel-btn { width: 35px; height: 35px; }
}

.bg-grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>