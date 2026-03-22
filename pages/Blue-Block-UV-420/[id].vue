<template>
  <div class="container">
    <NuxtLink to="/blue-block-uv-420" class="volver">
      ← Volver a BLUE BLOCK UV 420
    </NuxtLink>
    
    <CotizadorNuevo4 
      v-if="material" 
      :material="material" 
    />
    
    <div v-else class="error">
      Material no encontrado
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const { data } = await useFetch('/api/materiales4')

const materialId = Number(route.params.id)
const material = computed(() => {
  return data.value?.materiales.find(m => m.id === materialId)
})
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.volver {
  display: inline-block;
  margin-bottom: 20px;
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
}

.volver:hover {
  text-decoration: underline;
}

.error {
  text-align: center;
  padding: 40px;
  background: #f8d7da;
  color: #721c24;
  border-radius: 8px;
  border: 1px solid #f5c6cb;
}
</style>