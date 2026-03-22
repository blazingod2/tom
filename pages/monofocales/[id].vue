<script setup>
const route = useRoute()

const { data } = await useFetch('/api/materiales')

const materialId = Number(route.params.id)

const material = computed(() =>
  data.value?.materiales.find(m => m.id === materialId)
)
</script>

<template>
  <div class="page-container">
    
    <div class="header-actions">
      <NuxtLink to="/monofocales" class="btn-volver">
        <span class="icon">←</span>
        Volver a Monofocales
      </NuxtLink>
    </div>

    <CotizadorUniversal
      v-if="material"
      :material="material"
    />

    <div v-else class="empty-state">
      Material no encontrado
    </div>

  </div>
</template>

<style scoped>
/* Contenedor principal: Ancho máximo y centrado automático (la clave) */
.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: system-ui, -apple-system, sans-serif;
}

/* Espaciado del botón */
.header-actions {
  margin-bottom: 2rem;
}

/* Estilos del botón de volver */
.btn-volver {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background-color: #ffffff;
  color: #374151;
  text-decoration: none;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
}

.btn-volver:hover {
  background-color: #f3f4f6;
  color: #111827;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.btn-volver .icon {
  transition: transform 0.2s ease;
}

.btn-volver:hover .icon {
  transform: translateX(-4px);
}

/* Mensaje de error */
.empty-state {
  text-align: center;
  padding: 2rem;
  background-color: #fee2e2;
  color: #991b1b;
  border-radius: 8px;
  font-weight: 500;
  margin-top: 2rem;
}
</style>