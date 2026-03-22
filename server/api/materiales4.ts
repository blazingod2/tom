export default defineEventHandler(() => {
  return {
    materiales: [
      // 1.56 MONOFOCAL HI INDEX ANTIBLUE UV420
      {
        id: 1,
        nombre: "1.56 MONOFOCAL HI INDEX ANTIBLUE UV420",
        tipo: "Monofocal",
        indice: "1.56",
        marca: "BLUE BLOCK",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+4.00 a -8.00", cilindro: "0.00 a 2.00", precio: 60 },
          { nombre: "2ª serie", esfera: "+6.00 a -6.00", cilindro: "2.25 a 4.00", precio: 100 },
          { nombre: "3ª serie", esfera: "+6.00 a -6.00", cilindro: "4.25 a 6.00", precio: 140 },
          { nombre: "4ª serie", esfera: "-8.25 a -10.00", cilindro: "0.00 a 2.00", precio: 100 },
          { nombre: "5ª serie", esfera: "-6.25 a -10.00", cilindro: "2.25 a 4.00", precio: 220 },
          { nombre: "6ª serie", esfera: "-6.25 a -10.00", cilindro: "4.25 a 6.00", precio: 250 },
          { nombre: "7ª serie", esfera: "-10.25 a -14.00", cilindro: "0.00 a 2.00", precio: 250 }
        ]
      },
      
      // 1.59 MONOFOCAL POLICARBONATO BLUE BLOCK
      {
        id: 2,
        nombre: "1.59 MONOFOCAL POLICARBONATO BLUE BLOCK",
        tipo: "Monofocal",
        indice: "1.59",
        marca: "BLUE BLOCK",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+6.00 a -6.00", cilindro: "0.00 a 2.00", precio: 120 },
          { nombre: "2ª serie", esfera: "+6.00 a -6.00", cilindro: "2.25 a 4.00", precio: 170 },
          { nombre: "3ª serie", esfera: "+6.00 a -6.00", cilindro: "4.25 a 6.00", precio: 230 }
        ]
      },
      
      // 1.56 MONOFOCAL HI FOTO/ANTIBLUE UV420
      {
        id: 3,
        nombre: "1.56 MONOFOCAL HI FOTO/ANTIBLUE UV420",
        tipo: "Fotocromático",
        indice: "1.56",
        marca: "BLUE BLOCK",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+6.00 a -8.00", cilindro: "0.00 a 2.00", precio: 150 },
          { nombre: "2ª serie", esfera: "+6.00 a -6.00", cilindro: "2.25 a 4.00", precio: 200 },
          { nombre: "3ª serie", esfera: "+2.00 a -4.00", cilindro: "4.25 a 6.00", precio: 300 }
        ]
      },
      
      // 1.59 MONOFOCAL POLY FOTO/ANTIBLUE UV420
      {
        id: 4,
        nombre: "1.59 MONOFOCAL POLY FOTO/ANTIBLUE UV420",
        tipo: "Fotocromático",
        indice: "1.59",
        marca: "BLUE BLOCK",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+6.00 a -6.00", cilindro: "0.00 a 2.00", precio: 300 },
          { nombre: "2ª serie", esfera: "+6.00 a -6.00", cilindro: "2.25 a 4.00", precio: 400 }
        ]
      },
      
      // SEMITERMINADOS MONOFOCALES BLUE BLOCK
      {
        id: 5,
        nombre: "SEMITERMINADOS MONOFOCALES BLUE BLOCK",
        tipo: "Semiterminado",
        marca: "BLUE BLOCK",
        categoria: "semiterminado",
        tieneBases: true,
        tieneOpcionesAR: true,
        coloresAR: ["Verde", "Azul"],
        series: [
          { 
            nombre: "1.56 HI INDEX BLUE BLOCK SHMC", 
            tipo: "Monofocal", 
            indice: "1.56",
            tratamiento: "SHMC",
            precio: 150, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.56 HI INDEX FOTOCROMÁTICO BLUE BLOCK", 
            tipo: "Fotocromático", 
            indice: "1.56",
            colores: "Gris, Café, Morado, Rosa, Azul",
            precio: 258, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.59 POLICARBONATO BLUE BLOCK", 
            tipo: "Monofocal", 
            indice: "1.59",
            precio: 250, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.59 POLICARBONATO FOTOCROMÁTICO BLUE BLOCK HC SPIN", 
            tipo: "Fotocromático", 
            indice: "1.59",
            precio: 350, 
            bases: "0-2-4-6-8"
          },
          { 
            nombre: "1.60 HI INDEX MR-8 PLUS HC Y AR ALTO IMPACTO", 
            tipo: "Monofocal", 
            indice: "1.60",
            precio: 280, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.60 HI INDEX MR-8 ALTO IMPACTO FOTO", 
            tipo: "Fotocromático", 
            indice: "1.60",
            precio: 350, 
            bases: "0-2-4-6-8",
            opcionesAR: true
          },
          { 
            nombre: "1.60 HI INDEX MR-7 PLUS HC Y AR ALTO IMPACTO", 
            tipo: "Monofocal", 
            indice: "1.60",
            precio: 400, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.60 HI INDEX MR-7 FOTO BLUE BLOCK SHMC", 
            tipo: "Fotocromático", 
            indice: "1.60",
            precio: 800, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.67 HI INDEX MR-8 PLUS HC Y AR ALTO IMPACTO", 
            tipo: "Monofocal", 
            indice: "1.67",
            precio: 280, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.67 HI INDEX MR-8 ALTO IMPACTO FOTO", 
            tipo: "Fotocromático", 
            indice: "1.67",
            precio: 350, 
            bases: "0-2-4-6-8",
            opcionesAR: true
          },
          { 
            nombre: "1.67 HI INDEX MR-7 PLUS HC Y AR ALTO IMPACTO", 
            tipo: "Monofocal", 
            indice: "1.67",
            precio: 400, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.67 HI INDEX MR-7 FOTO BLUE BLOCK SHMC", 
            tipo: "Fotocromático", 
            indice: "1.67",
            precio: 800, 
            bases: "0-2-4-6-8-10",
            opcionesAR: true
          },
          { 
            nombre: "1.74 HI INDEX BLUE BLOCK HC Y AR", 
            tipo: "Monofocal", 
            indice: "1.74",
            precio: 1350, 
            bases: "0-2-4-6-8",
            opcionesAR: true
          },
          { 
            nombre: "1.74 HI INDEX FOTOCROMÁTICO BLUE BLOCK HC Y AR", 
            tipo: "Fotocromático", 
            indice: "1.74",
            precio: 1750, 
            bases: "0-2-4-6-8",
            opcionesAR: true
          }
        ]
      },
      
      // SEMITERMINADOS BIFOCALES Y PROGRESIVOS BLUE BLOCK
      {
        id: 6,
        nombre: "SEMITERMINADOS BIFOCALES Y PROGRESIVOS BLUE BLOCK",
        tipo: "Bifocal/Progresivo",
        marca: "BLUE BLOCK",
        categoria: "semiterminado-bifocal",
        requiereAdd: true,
        tieneBases: true,
        series: [
          { 
            nombre: "1.56 HI INDEX BIFOCAL FLAT TOP 28 BLUE BLOCK", 
            tipo: "Bifocal Flat Top 28", 
            indice: "1.56",
            precio: 200, 
            bases: "2-4-6-8", 
            add: "+1.00 a +3.00"
          },
          { 
            nombre: "1.56 HI INDEX BIFOCAL FLAT TOP 28 BLUE BLOCK FOTO/SHMC", 
            tipo: "Bifocal Flat Top 28", 
            indice: "1.56",
            tratamiento: "Fotocromático",
            precio: 280, 
            bases: "2-4-6-8", 
            add: "+1.00 a +3.00"
          },
          { 
            nombre: "1.56 HI INDEX BIFOCAL BLENDED BLUE BLOCK", 
            tipo: "Bifocal Blended", 
            indice: "1.56",
            precio: 200, 
            bases: "2-4-6-8", 
            add: "+1.00 a +3.00"
          },
          { 
            nombre: "1.56 HI INDEX BIFOCAL BLENDED BLUE BLOCK FOTO/SHMC", 
            tipo: "Bifocal Blended", 
            indice: "1.56",
            tratamiento: "Fotocromático",
            precio: 280, 
            add: "+1.00 a +3.00"
          },
          { 
            nombre: "1.56 HI INDEX PROGRESIVO PRO BLUE", 
            tipo: "Progresivo", 
            indice: "1.56",
            precio: 210, 
            bases: "2-4-6-8", 
            add: "+1.00 a +3.50"
          },
          { 
            nombre: "1.56 HI INDEX PROGRESIVO FOTOCROMÁTICO BLUE BLOCK", 
            tipo: "Progresivo", 
            indice: "1.56",
            tratamiento: "Fotocromático",
            precio: 335, 
            bases: "2-4-6-8", 
            add: "+1.00 a +3.50"
          },
          { 
            nombre: "1.59 POLICARBONATO PROGRESIVO BLUE BLOCK SHMC", 
            tipo: "Progresivo", 
            indice: "1.59",
            precio: 350, 
            bases: "3-5-7", 
            add: "+1.00 a +3.50"
          },
          { 
            nombre: "1.59 POLICARBONATO PROGRESIVO FOTOCROMÁTICO HC BLUE BLOCK", 
            tipo: "Progresivo", 
            indice: "1.59",
            tratamiento: "Fotocromático",
            precio: 500, 
            bases: "3-5-7", 
            add: "+1.00 a +3.50"
          }
        ]
      },
      
      // 1.60 MONOF. MR8 PLUS/ANTIBLUE UV420
      {
        id: 7,
        nombre: "1.60 MONOF. MR8 PLUS/ANTIBLUE UV420",
        tipo: "Monofocal",
        indice: "1.60",
        marca: "BLUE BLOCK",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+6.00 a -6.00", cilindro: "0.00 a 2.00", precio: 160 },
          { nombre: "2ª serie", esfera: "+6.00 a -6.00", cilindro: "2.25 a 4.00", precio: 210 },
          { nombre: "3ª serie", esfera: "-6.25 a -8.00", cilindro: "0.00 a 2.00", precio: 210 },
          { nombre: "4ª serie", esfera: "-8.25 a -10.00", cilindro: "0.00", precio: 250 }
        ]
      },
      
      // 1.60 MONOFOCAL FOTO BLUE
      {
        id: 8,
        nombre: "1.60 MONOFOCAL FOTO BLUE",
        tipo: "Fotocromático",
        indice: "1.60",
        marca: "BLUE BLOCK",
        categoria: "monofocal",
        series: [
          { nombre: "1ª serie", esfera: "+6.00 a -6.00", cilindro: "0.00 a 2.00", precio: 200 },
          { nombre: "2ª serie", esfera: "0.00 a -6.00", cilindro: "2.25 a 4.00", precio: 250 },
          { nombre: "3ª serie", esfera: "-6.25 a -10.00", cilindro: "0.00", precio: 300 }
        ]
      },
      
      // BIFOCALES Y PROGRESIVOS (terminados)
      {
        id: 9,
        nombre: "BIFOCALES Y PROGRESIVOS",
        tipo: "Bifocal/Progresivo",
        marca: "BLUE BLOCK",
        categoria: "bifocal-progresivo-terminado",
        requiereAdd: true,
        restriccion: "Esfera: -2.00 a +3.00 | Add: 1.00 a 3.00",
        series: [
          { 
            nombre: "1.56 HI INDEX BIFOCAL FLAT TOP 28 BLUE BLOCK", 
            tipo: "Bifocal Flat Top 28", 
            indice: "1.56",
            precio: 250
          },
          { 
            nombre: "1.56 HI INDEX BIFOCAL FLAT TOP 28 FOTO/BLUE BLOCK", 
            tipo: "Bifocal Flat Top 28", 
            indice: "1.56",
            tratamiento: "Fotocromático",
            precio: 500
          },
          { 
            nombre: "1.56 HI INDEX BIFOCAL BLENDED BLUE BLOCK", 
            tipo: "Bifocal Blended", 
            indice: "1.56",
            precio: 280
          },
          { 
            nombre: "1.56 HI INDEX BIFOCAL BLENDED FOTO/BLUE BLOCK", 
            tipo: "Bifocal Blended", 
            indice: "1.56",
            tratamiento: "Fotocromático",
            precio: 500
          },
          { 
            nombre: "1.56 HI INDEX PROGRESIVO PRO BLUE", 
            tipo: "Progresivo", 
            indice: "1.56",
            precio: 400
          },
          { 
            nombre: "1.56 HI INDEX PROGRESIVO FOTO BLUE BLOCK", 
            tipo: "Progresivo", 
            indice: "1.56",
            tratamiento: "Fotocromático",
            precio: 600
          },
          { 
            nombre: "1.59 POLICARBONATO PROGRESIVO FOTO BLUE BLOCK", 
            tipo: "Progresivo", 
            indice: "1.59",
            tratamiento: "Fotocromático",
            precio: 700
          },
          { 
            nombre: "1.59 POLICARBONATO PROGRESIVO BLUE BLOCK", 
            tipo: "Progresivo", 
            indice: "1.59",
            precio: 600
          }
        ]
      }
    ]
  }
})