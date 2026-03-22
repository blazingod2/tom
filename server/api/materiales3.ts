export default defineEventHandler(() => {
  return {
    materiales: [
      // EASY-DRIVE
      {
        id: 1,
        nombre: "EASY-DRIVE",
        tipo: "Monofocal/Progresivo",
        marca: "BUYES OPTICAL",
        categoria: "easy-drive",
        tienePedidosEspeciales: true,
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Monofocal",
            esfera: "+2.00 a -5.00", 
            cilindro: "0.00 a -2.00", 
            precio: 450 
          },
          { 
            nombre: "Pedido especial monofocal", 
            tipo: "Monofocal",
            descripcion: "+4.00-4.00x / -6.00-6.00x", 
            esfera: "+4.00 a -6.00", 
            cilindro: "-4.00 a -6.00", 
            precio: 700 
          },
          { 
            nombre: "Pedido especial progresivo", 
            tipo: "Progresivo",
            descripcion: "+6.00-4.00x / -8.00-4.00x add +0.75 a +3.50", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-4.00", 
            add: "+0.75 a +3.50",
            precio: 1000 
          }
        ]
      },
      
      // SAPHIR RETILENS
      {
        id: 2,
        nombre: "SAPHIR RETILENS",
        tipo: "Monofocal/Progresivo",
        marca: "BUYES OPTICAL",
        categoria: "saphir-retilens",
        tienePedidosEspeciales: true,
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Monofocal",
            esfera: "+3.00 a -4.00", 
            cilindro: "0.00 a -2.00", 
            precio: 180 
          },
          { 
            nombre: "2ª serie", 
            tipo: "Monofocal",
            esfera: "0.00 a -4.00", 
            cilindro: "-2.25 a -4.00", 
            precio: 350 
          },
          { 
            nombre: "Pedido especial monofocal", 
            tipo: "Monofocal",
            descripcion: "+6.00-6.00x / -8.00-6.00x", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-6.00", 
            precio: 500 
          },
          { 
            nombre: "Pedido especial progresivo", 
            tipo: "Progresivo",
            descripcion: "+6.00-4.00x / -8.00-4.00x add +0.75 a +3.50", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-4.00", 
            add: "+0.75 a +3.50",
            precio: 1000 
          }
        ]
      },
      
      // SAPHIR GAMING
      {
        id: 3,
        nombre: "SAPHIR GAMING",
        tipo: "Monofocal/Progresivo",
        marca: "BUYES OPTICAL",
        categoria: "saphir-gaming",
        tienePedidosEspeciales: true,
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Monofocal",
            esfera: "0.00 a -4.00", 
            cilindro: "0.00 a -2.00", 
            precio: 220 
          },
          { 
            nombre: "2ª serie", 
            tipo: "Monofocal",
            esfera: "0.00 a -4.00", 
            cilindro: "-2.25 a -4.00", 
            precio: 400 
          },
          { 
            nombre: "Pedido especial monofocal", 
            tipo: "Monofocal",
            descripcion: "+6.00-6.00x / -8.00-6.00x", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-6.00", 
            precio: 650 
          },
          { 
            nombre: "Pedido especial progresivo", 
            tipo: "Progresivo",
            descripcion: "Seperflex", 
            precio: 1100 
          }
        ]
      },
      
      // ZYCONIC ANTIFOG
      {
        id: 4,
        nombre: "ZYCONIC ANTIFOG",
        tipo: "Monofocal/Progresivo",
        marca: "BUYES OPTICAL",
        categoria: "zyconic-antifog",
        tienePedidosEspeciales: true,
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Monofocal",
            esfera: "0.00 a -5.00", 
            cilindro: "0.00 a -2.00", 
            precio: 250 
          },
          { 
            nombre: "Pedido especial monofocal", 
            tipo: "Monofocal",
            descripcion: "+6.00-4.00x / -8.00-4.00x", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-4.00", 
            precio: 500 
          },
          { 
            nombre: "Pedido especial progresivo", 
            tipo: "Progresivo",
            descripcion: "+6.00-4.00x / -8.00-4.00x add +0.75 a +3.50", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-4.00", 
            add: "+0.75 a +3.50",
            precio: 1500 
          }
        ]
      },
      
      // PHOTOFIT Fucsia
      {
        id: 5,
        nombre: "PHOTOFIT Fucsia",
        tipo: "Fotocromático",
        marca: "BUYES OPTICAL",
        categoria: "photofit-fucsia",
        tienePedidosEspeciales: true,
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Fotocromático",
            esfera: "0.00 a -3.00", 
            cilindro: "0.00 a -2.00", 
            precio: 550 
          },
          { 
            nombre: "Pedido especial monofocal", 
            tipo: "Fotocromático",
            descripcion: "Cilindro: -8.00 a -6.00", 
            cilindro: "-8.00 a -6.00", 
            precio: 1000 
          }
        ]
      },
      
      // PHOTOFIT360 + RETILENS
      {
        id: 6,
        nombre: "PHOTOFIT360 + RETILENS",
        tipo: "Fotocromático",
        marca: "BUYES OPTICAL",
        categoria: "photofit360-retilens",
        tienePedidosEspeciales: true,
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Monofocal",
            esfera: "+3.00 a -6.00", 
            cilindro: "0.00 a -2.00", 
            precio: 550 
          },
          { 
            nombre: "2ª serie", 
            tipo: "Monofocal",
            esfera: "0.00 a -4.00", 
            cilindro: "-2.25 a -4.00", 
            precio: 750 
          },
          { 
            nombre: "Pedido especial monofocal", 
            tipo: "Monofocal",
            descripcion: "+4.00-6.00x / -8.00-6.00x", 
            esfera: "+4.00 a -8.00", 
            cilindro: "-6.00", 
            precio: 1000 
          },
          { 
            nombre: "Pedido especial progresivo", 
            tipo: "Progresivo",
            descripcion: "+6.00-4.00x / -8.00-4.00x add +0.75 a +3.50", 
            esfera: "+6.00 a -8.00", 
            cilindro: "-4.00", 
            add: "+0.75 a +3.50",
            precio: 1200 
          }
        ]
      },
      
      // SAPHIR Ultra Hard
      {
        id: 7,
        nombre: "SAPHIR Ultra Hard",
        tipo: "Monofocal",
        marca: "BUYES OPTICAL",
        categoria: "saphir-ultra-hard",
        series: [
          { 
            nombre: "1ª serie", 
            tipo: "Monofocal",
            esfera: "+4.00 a -6.00", 
            cilindro: "0.00 a -2.00", 
            precio: 300 
          },
          { 
            nombre: "2ª serie", 
            tipo: "Monofocal",
            esfera: "+4.00 a -4.00", 
            cilindro: "-2.25 a -4.00", 
            precio: 400 
          },
          { 
            nombre: "3ª serie", 
            tipo: "Monofocal",
            esfera: "+6.00 a -8.00", 
            cilindro: "-4.25 a -6.00", 
            precio: 500 
          }
        ]
      },
      
      // Easyfit (múltiples opciones)
      {
        id: 8,
        nombre: "Easyfit",
        tipo: "Progresivo",
        marca: "BUYES OPTICAL",
        categoria: "easyfit",
        tieneMultiplesOpciones: true,
        tieneOpcionesTratamiento: true,
        opcionesTratamiento: ["Blanco", "AR-Cleany", "Photo Blanco", "Photo AR-Cleany", "AR-Violet", "Photo AR-Violet"],
        series: [
          // 1.56 HI INDEX UV 400 PROGRESIVO SEMI UV 400
          {
            nombre: "1.56 HI INDEX UV 400 PROGRESIVO SEMI UV 400",
            tipo: "Progresivo Semi",
            indice: "1.56",
            base: "1.00/2.00 a 4.00/6.00",
            add: "0.75 a 3.50",
            tratamientos: {
              "Blanco": 230,
              "AR-Cleany": 250,
              "Photo Blanco": 350,
              "Photo AR-Cleany": 400
            }
          },
          // 1.56 HI INDEX UV 420 PROGRESIVO SEMI UV 420 (VIOLET)
          {
            nombre: "1.56 HI INDEX UV 420 PROGRESIVO SEMI UV 420 (VIOLET)",
            tipo: "Progresivo Semi",
            indice: "1.56",
            base: "1.00/2.00 a 4.00/6.00",
            add: "1.00 a 3.00",
            tratamientos: {
              "AR-Violet": 350,
              "Photo AR-Violet": 450
            }
          },
          // 1.56 HI INDEX PROGRESIVO SEMI CON RETILENS
          {
            nombre: "1.56 HI INDEX PROGRESIVO SEMI CON RETILENS",
            tipo: "Progresivo Semi",
            indice: "1.56",
            base: "1.00/2.00 a 4.00/6.00",
            add: "0.75 a 3.50",
            tratamientos: {
              "AR-Cleany": 400
            }
          },
          // 1.56 HI INDEX UV 400 PROGRESIVE TERMINADO UV 400
          {
            nombre: "1.56 HI INDEX UV 400 PROGRESIVO TERMINADO UV 400",
            tipo: "Progresivo Terminado",
            indice: "1.56",
            opciones: [
              { esfera: "0.00", add: "0.75 a 3.50", tratamientos: { "Blanco": 180, "AR-Cleany": 200, "Photo Blanco": 350, "Photo AR-Cleany": 400 } },
              { esfera: "+0.25 a +3.00", add: "1.00 a 3.00", tratamientos: { "Blanco": 180, "AR-Cleany": 200, "Photo Blanco": 350, "Photo AR-Cleany": 400 } },
              { esfera: "-0.25 a -2.00", add: "1.00 a 3.00", tratamientos: { "Blanco": 180, "AR-Cleany": 200, "Photo Blanco": 350, "Photo AR-Cleany": 400 } }
            ]
          },
          // 1.56 HI INDEX UV 420 PROGRESIVO TERMINADO UV 420 (VIOLET)
          {
            nombre: "1.56 HI INDEX UV 420 PROGRESIVO TERMINADO UV 420 (VIOLET)",
            tipo: "Progresivo Terminado",
            indice: "1.56",
            opciones: [
              { esfera: "0.00", add: "1.00 a 3.00", tratamientos: { "AR-Violet": 300, "Photo AR-Violet": 600 } },
              { esfera: "+0.25 a +3.00", add: "1.00 a 3.00", tratamientos: { "AR-Violet": 300, "Photo AR-Violet": 600 } },
              { esfera: "-0.25 a -2.00", add: "1.00 a 3.00", tratamientos: { "AR-Violet": 300, "Photo AR-Violet": 600 } }
            ]
          }
        ]
      }
    ]
  }
})