<template>
  <footer class="footer">
    <div class="footer-wave">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
      </svg>
    </div>

    <div class="footer-container">
      <div class="footer-grid">
        
        <div v-for="loc in locations" :key="loc.city" class="footer-column">
          <h3 class="footer-title">
            <i class="fas fa-city title-icon"></i> {{ loc.city }}
          </h3>
          <div class="contact-list">
            <div v-for="(item, index) in loc.info" :key="index" class="contact-item">
              <div class="icon-wrapper"><i :class="item.icon"></i></div>
              <div class="item-content">
                <span class="item-label">{{ item.label }}</span>
                <p class="item-text" v-html="item.text"></p>
              </div>
            </div>
          </div>
        </div>

        <div class="footer-brand">
          <div class="logo-wrapper">
            <img src="/images/logo.png" alt="Optic Lens" class="footer-logo" loading="lazy" />
          </div>
          <div class="brand-text">
            <h2>Optic Lens</h2>
            <p>Tu visión, nuestra prioridad</p>
          </div>
          <div class="social-links">
            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>

      </div>
    </div>

    <div class="footer-bottom">
      <div class="legal-links">
        <NuxtLink to="/privacidad">Políticas de Privacidad</NuxtLink>
        <span class="dot">•</span>
        <NuxtLink to="/terminos">Términos y Condiciones</NuxtLink>
      </div>
      <p class="copy">© {{ new Date().getFullYear() }} Optic Lens. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
const locations = [
  {
    city: 'Irapuato',
    info: [
      { icon: 'fas fa-map-marker-alt', label: 'Dirección', text: 'Progreso #324 col. Rodríguez CP. 36690' },
      { icon: 'fas fa-clock', label: 'Horario', text: 'L-V 8:30am a 5:30pm <br> Sáb 9:00am a 2:00pm' },
      { icon: 'fas fa-phone-alt', label: 'Teléfono', text: '<a href="tel:4626244482">462 624 44 82</a> / <a href="tel:4626260654">462 626 06 54</a>' },
      { icon: 'fas fa-box', label: 'Almacén', text: '<a href="tel:46217100441">462 171 00 441</a>' },
      { icon: 'fas fa-glasses', label: 'Armazones', text: '<a href="tel:4622652673">462 265 26 73</a>' },
      { icon: 'fas fa-credit-card', label: 'Crédito y cobranza', text: '<a href="tel:4623691589">462 369 15 89</a>' },
      { icon: 'fas fa-envelope', label: 'Correo', text: '<a href="mailto:Tom_lens@live.com.mx">Tom_lens@live.com.mx</a>' }
    ]
  },
  {
    city: 'Celaya',
    info: [
      { icon: 'fas fa-map-marker-alt', label: 'Dirección', text: 'Plaza Morelos local 19 <br> Morelos #134 Col. Centro CP. 38000' },
      { icon: 'fas fa-clock', label: 'Horario', text: 'L-V 9:00am a 5:30pm <br> Sáb 9:00am a 2:00pm' },
      { icon: 'fas fa-phone-alt', label: 'Teléfono', text: '<a href="tel:4612153116">461 215 31 16</a> / <a href="tel:4616883975">461 688 39 75</a>' },
      { icon: 'fas fa-box', label: 'Almacén', text: '<a href="tel:4612642443">461 264 24 43</a>' },
      { icon: 'fas fa-glasses', label: 'Armazones', text: '<a href="tel:4622652704">462 265 27 04</a>' },
      { icon: 'fas fa-envelope', label: 'Correo Almacén', text: '<a href="mailto:opticlens.trabajos@gmail.com">opticlens.trabajos@gmail.com</a>' },
      { icon: 'fas fa-chart-line', label: 'Administración', text: '<a href="mailto:gutiopticlens167@gmail.com">gutiopticlens167@gmail.com</a>' }
    ]
  }
]
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #006064 0%, #00838F 100%);
  color: #fff;
  position: relative;
  overflow: hidden;
  font-family: 'Segoe UI', Roboto, sans-serif;
  margin-top: 4rem;
}

.footer-wave {
  height: 60px;
  color: #4DD0E1;
  transform: rotate(180deg);
  margin-bottom: -1px;
}

.footer-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
}

/* GRID PRINCIPAL: Desktop 3 columnas */
.footer-grid {
  display: grid;
  grid-template-columns: 1fr 320px 1fr;
  gap: 2.5rem;
  align-items: stretch;
}

/* Estilo de Columnas */
.footer-column {
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s ease;
}

.footer-column:hover { transform: translateY(-5px); }

.footer-title {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 2px solid #4DD0E1;
  padding-bottom: 10px;
}

.contact-list { display: flex; flex-direction: column; gap: 1.25rem; }

.contact-item { display: flex; gap: 15px; align-items: flex-start; }

.icon-wrapper {
  background: #4DD0E1;
  color: #006064;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 1rem;
}

.item-label { font-size: 0.8rem; text-transform: uppercase; color: #B2EBF2; display: block; margin-bottom: 2px; }
.item-text { font-size: 1rem; margin: 0; line-height: 1.4; color: #ffffff; }
.item-text a { color: #ffffff; text-decoration: none; transition: color 0.3s; }
.item-text a:hover { color: #4DD0E1; }

/* Centro: Marca */
.footer-brand {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  background: rgba(255, 255, 255, 0.08);
  padding: 2rem;
  border-radius: 32px;
  border: 2px solid rgba(77, 208, 225, 0.3);
}

.footer-logo {
  width: 200px;
  background: #fff;
  padding: 15px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.brand-text h2 { 
  font-size: 2.2rem; 
  margin: 0 0 0.5rem; 
  background: linear-gradient(#fff, #B2EBF2); 
  -webkit-background-clip: text; 
  -webkit-text-fill-color: transparent; 
}
.brand-text p { color: #E0F7FA; font-style: italic; margin: 0; }

.social-links { display: flex; gap: 1.25rem; }
.social-links a {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: 0.3s;
  text-decoration: none;
  font-size: 1.2rem;
}
.social-links a:hover { background: #4DD0E1; color: #006064; transform: scale(1.1); }

/* Footer Bottom */
.footer-bottom {
  background: rgba(0,0,0,0.3);
  padding: 2rem;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.legal-links { margin-bottom: 1rem; }
.legal-links a { 
  color: #E0F7FA; 
  text-decoration: none; 
  margin: 0 15px; 
  font-size: 1rem;
  transition: color 0.3s;
}
.legal-links a:hover { color: #ffffff; }
.dot { color: #4DD0E1; }
.copy { font-size: 0.9rem; opacity: 0.8; margin: 0; }

/* RESPONSIVE: Mobile */
@media (max-width: 968px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer-brand { 
    order: -1; 
    padding: 1.5rem;
  }
  
  .footer-column {
    padding: 1.5rem;
  }
}
</style>