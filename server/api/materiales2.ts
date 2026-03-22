export default defineEventHandler(() => {
  return {
    materiales: [
      // MONOFOCAL CR-39 UC Y HC
      {
        id: 1,
        nombre: "MONOFOCAL CR-39 UC Y HC",
        tipo: "Monofocal",
        indice: "1.49",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+4.00 a -4.00", cilindro: "0.00 a 2.00", precio: 13 },
          { nombre: "2ª serie", esfera: "+6.00 a -6.00", cilindro: "0.00 a 2.00", precio: 20 },
          { nombre: "3ª serie", esfera: "+4.00 a -6.00", cilindro: "2.25 a 3.00", precio: 30 },
          { nombre: "4ª serie", esfera: "+4.00 a -6.00", cilindro: "3.25 a 4.00", precio: 40 },
          { nombre: "5ª serie", esfera: "+4.00 a -6.00", cilindro: "4.25 a 6.00", precio: 55 }
        ]
      },
      
      // MONOFOCAL HI INDEX HC
      {
        id: 2,
        nombre: "MONOFOCAL HI INDEX HC",
        tipo: "Monofocal",
        indice: "1.56",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+4.00 a -6.00", cilindro: "0.00 a 2.00", precio: 35 },
          { nombre: "2ª serie", esfera: "+4.25 a +6.00", cilindro: "0.00 a 2.00", precio: 80 },
          { nombre: "3ª serie", esfera: "-6.25 a -8.00", cilindro: "0.00 a 2.00", precio: 80 }
        ]
      },
      
      // MONOFOCAL HI INDEX ANTIRREFLEJANTE
      {
        id: 3,
        nombre: "MONOFOCAL HI INDEX ANTIRREFLEJANTE",
        tipo: "Monofocal",
        indice: "1.56",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+4.00 a -6.00", cilindro: "0.00 a 2.00", precio: 25 },
          { nombre: "2ª serie", esfera: "+4.25 a +6.00 y -6.25 a -8.00", cilindro: "0.00 a 2.00", precio: 35 },
          { nombre: "3ª serie A", esfera: "+6.25 a +8.00 y -8.25 a -10.00", cilindro: "0.00 a 2.00", precio: 70 },
          { nombre: "3ª serie B", esfera: "+6.00 a -8.00", cilindro: "2.25 a 4.00", precio: 50 },
          { nombre: "4ª serie A", esfera: "-8.25 a -10.00", cilindro: "2.25 a 4.00", precio: 130 },
          { nombre: "4ª serie B", esfera: "+6.00 a -6.00", cilindro: "4.25 a 6.00", precio: 90 },
          { nombre: "5ª serie A", esfera: "-10.25 a -15.00", cilindro: "0.00 a 2.00", precio: 120 },
          { nombre: "5ª serie B", esfera: "-6.25 a -10.00", cilindro: "4.25 a 6.00", precio: 170 },
          { nombre: "6ª serie A", esfera: "-15.50 a -20.00", cilindro: "0.00 a 2.00", precio: 150 },
          { nombre: "6ª serie B", esfera: "-10.25 a -15.00", cilindro: "2.25 a 4.00", precio: 150 }
        ]
      },
      
      // MONOFOCAL HI INDEX FOTOCROMATICO
      {
        id: 4,
        nombre: "MONOFOCAL HI INDEX FOTOCROMATICO",
        tipo: "Monofocal",
        indice: "1.56",
        categoria: "monofocal_fotocromatico",
        tieneOpcionesHCAR: true,
        series: [
          { nombre: "1ª serie HC", esfera: "+4.00 a -6.00", cilindro: "0.00 a 2.00", precio: 80, tipo: "HC" },
          { nombre: "1ª serie AR", esfera: "+4.00 a -6.00", cilindro: "0.00 a 2.00", precio: 90, tipo: "HC+AR" },
          { nombre: "1ª serie HC+", esfera: "+4.25 a +6.00", cilindro: "0.00 a 2.00", precio: 105, tipo: "HC" },
          { nombre: "1ª serie AR+", esfera: "+4.25 a +6.00", cilindro: "0.00 a 2.00", precio: 115, tipo: "HC+AR" },
          { nombre: "1ª serie HC/AR", esfera: "-6.25 a -8.00", cilindro: "0.00 a 2.00", precio: 135, tipo: "HC+AR" },
          { nombre: "1ª serie HC/AR+", esfera: "-8.25 a -10.00", cilindro: "0.00 a 2.00", precio: 190, tipo: "HC+AR" },
          { nombre: "2ª serie HC", esfera: "+4.00 a -6.00", cilindro: "2.25 a 4.00", precio: 125, tipo: "HC" },
          { nombre: "2ª serie AR", esfera: "+4.00 a -6.00", cilindro: "2.25 a 4.00", precio: 135, tipo: "HC+AR" },
          { nombre: "2ª serie HC+", esfera: "+4.25 a +6.00", cilindro: "2.25 a 4.00", precio: 150, tipo: "HC" },
          { nombre: "2ª serie AR+", esfera: "+4.25 a +6.00", cilindro: "2.25 a 4.00", precio: 160, tipo: "HC+AR" },
          { nombre: "3ª serie HC", esfera: "+4.00 a -6.00", cilindro: "4.25 a 6.00", precio: 175, tipo: "HC" },
          { nombre: "3ª serie AR", esfera: "+4.00 a -6.00", cilindro: "4.25 a 6.00", precio: 185, tipo: "HC+AR" },
          { nombre: "3ª serie HC/AR", esfera: "+4.25 a +6.00", cilindro: "4.25 a 6.00", precio: 210, tipo: "HC+AR" }
        ]
      },
      
      // MONOFOCAL POLICARBONATO
      {
        id: 5,
        nombre: "MONOFOCAL POLICARBONATO",
        tipo: "Monofocal",
        indice: "1.59",
        categoria: "monofocal_policarbonato",
        tieneOpcionesHCAR: true,
        series: [
          { nombre: "1ª serie HC", esfera: "+4.00 a -6.00", cilindro: "0.00 a 2.00", precio: 45, tipo: "HC" },
          { nombre: "1ª serie AR", esfera: "+4.00 a -6.00", cilindro: "0.00 a 2.00", precio: 70, tipo: "HC+AR" },
          { nombre: "1ª serie HC+", esfera: "+4.25 a +6.00", cilindro: "0.00 a 2.00", precio: 75, tipo: "HC" },
          { nombre: "1ª serie AR+", esfera: "+4.25 a +6.00", cilindro: "0.00 a 2.00", precio: 100, tipo: "HC+AR" },
          { nombre: "2ª serie HC", esfera: "+4.00 a -4.00", cilindro: "2.25 a 4.00", precio: 125, tipo: "HC" },
          { nombre: "2ª serie AR", esfera: "+4.00 a -4.00", cilindro: "2.25 a 4.00", precio: 140, tipo: "HC+AR" },
          { nombre: "2ª serie HC+", esfera: "+4.25 a +6.00", cilindro: "2.25 a 4.00", precio: 150, tipo: "HC" },
          { nombre: "2ª serie AR+", esfera: "+4.25 a +6.00", cilindro: "2.25 a 4.00", precio: 190, tipo: "HC+AR" },
          { nombre: "3ª serie HC", esfera: "-4.25 a -6.00", cilindro: "2.25 a 4.00", precio: 130, tipo: "HC" },
          { nombre: "3ª serie AR", esfera: "-4.25 a -6.00", cilindro: "2.25 a 4.00", precio: 150, tipo: "HC+AR" },
          { nombre: "3ª serie HC+", esfera: "0.00 a -6.00", cilindro: "4.25 a 6.00", precio: 130, tipo: "HC" },
          { nombre: "3ª serie AR+", esfera: "0.00 a -6.00", cilindro: "4.25 a 6.00", precio: 150, tipo: "HC+AR" },
          { nombre: "4ª serie HC", esfera: "+0.25 a +2.00", cilindro: "4.25 a 6.00", precio: 165, tipo: "HC" },
          { nombre: "4ª serie AR", esfera: "+0.25 a +2.00", cilindro: "4.25 a 6.00", precio: 175, tipo: "HC+AR" },
          { nombre: "4ª serie HC+", esfera: "+2.25 a +6.00", cilindro: "4.25 a 6.00", precio: 165, tipo: "HC" },
          { nombre: "4ª serie AR+", esfera: "+2.25 a +6.00", cilindro: "4.25 a 6.00", precio: 175, tipo: "HC+AR" }
        ]
      },
      
      // MONOFOCAL SUPER HI INDEX AR
      {
        id: 6,
        nombre: "MONOFOCAL SUPER HI INDEX AR",
        tipo: "Monofocal",
        indice: "1.67",
        categoria: "monofocal",
        series: [
          { nombre: "4ª serie A", esfera: "-15.50 a -20.00", cilindro: "0.00", precio: 350 },
          { nombre: "4ª serie B", esfera: "-12.50 a -14.00", cilindro: "0.25 a 2.00", precio: 350 },
          { nombre: "4ª serie C", esfera: "0.00 a -14.00", cilindro: "2.25 a 6.00", precio: 350 },
          { nombre: "5ª serie", esfera: "+1.00 a +6.00", cilindro: "2.25 a 4.00", precio: 300 }
        ]
      },
      
      // MONOFOCAL CRISTAL TERMINADO
      {
        id: 7,
        nombre: "MONOFOCAL CRISTAL TERMINADO",
        tipo: "Monofocal",
        indice: "1.53",
        categoria: "monofocal_cristal",
        series: [
          { nombre: "1ª serie W", esfera: "+4.00 a -4.00", cilindro: "0.00 a 2.00", precio: 80, tipo: "W" },
          { nombre: "1ª serie PGX", esfera: "+4.00 a -4.00", cilindro: "0.00 a 2.00", precio: 100, tipo: "PGX" },
          { nombre: "2ª serie PGX", esfera: "-4.25 a -6.00", cilindro: "0.00 a 2.00", precio: 140, tipo: "PGX" },
          { nombre: "3ª serie W", esfera: "0.00 a -4.00", cilindro: "2.25 a 4.00", precio: 120, tipo: "W" },
          { nombre: "3ª serie PGX", esfera: "+4.00 a -4.00", cilindro: "2.25 a 4.00", precio: 140, tipo: "PGX" }
        ]
      },
      
      // BIFOCALES TERMINADOS
      {
        id: 8,
        nombre: "BIFOCALES TERMINADOS",
        tipo: "Bifocal",
        indice: "Múltiple",
        categoria: "bifocal",
        requiereAdd: true,
        series: [
          { nombre: "CR-39 Flat Top 28 HC", precio: 50, tipo: "CR-39", diseño: "Flat Top 28", tratamiento: "HC" },
          { nombre: "CR-39 Blended HC", precio: 50, tipo: "CR-39", diseño: "Blended", tratamiento: "HC" },
          { nombre: "HI Index Flat Top 28 AR", precio: 100, tipo: "HI Index 1.56", diseño: "Flat Top 28", tratamiento: "AR" },
          { nombre: "HI Index Blended AR", precio: 100, tipo: "HI Index 1.56", diseño: "Blended", tratamiento: "AR" },
          { nombre: "HI Index Flat Top 28 Foto HC", precio: 260, tipo: "HI Index 1.56", diseño: "Flat Top 28", tratamiento: "Foto HC" },
          { nombre: "HI Index Flat Top 28 Foto AR", precio: 280, tipo: "HI Index 1.56", diseño: "Flat Top 28", tratamiento: "Foto AR" },
          { nombre: "HI Index Blended Foto HC", precio: 260, tipo: "HI Index 1.56", diseño: "Blended", tratamiento: "Foto HC" },
          { nombre: "HI Index Blended Foto AR", precio: 280, tipo: "HI Index 1.56", diseño: "Blended", tratamiento: "Foto AR" },
          { nombre: "Policarbonato Flat Top 28 HC", precio: 240, tipo: "Policarbonato 1.59", diseño: "Flat Top 28", tratamiento: "HC" },
          { nombre: "Policarbonato Flat Top 28 AR", precio: 260, tipo: "Policarbonato 1.59", diseño: "Flat Top 28", tratamiento: "AR" },
          { nombre: "Policarbonato Blended HC", precio: 300, tipo: "Policarbonato 1.59", diseño: "Blended", tratamiento: "HC" },
          { nombre: "Policarbonato Blended AR", precio: 380, tipo: "Policarbonato 1.59", diseño: "Blended", tratamiento: "AR" },
          { nombre: "Policarbonato Flat Top 28 Foto AR", precio: 700, tipo: "Policarbonato 1.59", diseño: "Flat Top 28", tratamiento: "Foto AR" },
          { nombre: "Cristal W Flat Top 28", precio: 250, tipo: "Cristal W", diseño: "Flat Top 28" },
          { nombre: "Cristal PGX Flat Top 28", precio: 300, tipo: "Cristal PGX", diseño: "Flat Top 28" }
        ],
        restriccion: "Esfera: -2.00 a +3.00 | Add: +1.00 a +3.00"
      },
      
      // PROGRESIVOS TERMINADOS
      {
        id: 9,
        nombre: "PROGRESIVOS TERMINADOS",
        tipo: "Progresivo",
        indice: "Múltiple",
        categoria: "progresivo",
        requiereAdd: true,
        series: [
          { nombre: "CR-39 HC Tintable", precio: 130, tipo: "CR-39 1.49", tratamiento: "HC Tintable" },
          { nombre: "HI Index AR PRO PLUS", precio: 140, tipo: "HI Index 1.56", tratamiento: "AR PRO PLUS" },
          { nombre: "HI Index FOTO HC PRO PLUS", precio: 320, tipo: "HI Index 1.56", tratamiento: "FOTO HC PRO PLUS" },
          { nombre: "HI Index FOTO AR PRO PLUS", precio: 340, tipo: "HI Index 1.56", tratamiento: "FOTO AR PRO PLUS" },
          { nombre: "Policarbonato HC PRO PLUS", precio: 450, tipo: "Policarbonato 1.59", tratamiento: "HC PRO PLUS" },
          { nombre: "Policarbonato AR PRO PLUS", precio: 500, tipo: "Policarbonato 1.59", tratamiento: "AR PRO PLUS" }
        ],
        restriccion: "Esfera: -2.00 a +3.00 | Add: +1.00 a +3.00"
      },
      
      // MONOFOCALES TERMINADAS PARA SOL
      {
        id: 10,
        nombre: "MONOFOCALES TERMINADAS PARA SOL",
        tipo: "Solar",
        indice: "1.49 / Cristal",
        categoria: "solar",
        series: [
          { nombre: "Entintada Uniforme", colores: "Gris, Café, G-15", Rx: "0.00", precio: 25 },
          { nombre: "Entintada Desvanecido", colores: "Gris, Café", Rx: "0.00", precio: 25 },
          { nombre: "Polarizada", colores: "Gris, Café, G-15, Amarillo", Rx: "0.00 a -2.00", precio: 150 },
          { nombre: "Polarizada para Recorte", colores: "Gris, Café, Ámbar, Verde, G-15", Rx: "0.00", precio: 50 },
          { nombre: "Polarizada Espejo", colores: "Rojo, Plata, Azul, Verde, Rosa, Oro, Púrpura", Rx: "0.00", precio: 200 },
          { nombre: "Espejo", colores: "Rojo, Plata, Azul, Verde, Rosa, Oro, Púrpura", Rx: "0.00", precio: 75 },
          { nombre: "Cristal G-15", descripcion: "Verde Ray Ban", Rx: "0.00", precio: 60 }
        ]
      }
    ]
  }
})