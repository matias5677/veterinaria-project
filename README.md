
# Gestor Veterinaria - Proyecto Final Programación 3 (Comisión 12 - UTN Trancas 2025)

Este proyecto es una **aplicación React** creada con Vite que simula la gestión de una veterinaria.
La base de datos está simulada con **json-server** (db.json).

## Requisitos asumidos
- Node.js (v16+ / v18+ recomendado)
- npm

## Instalación local (pasos exactos - copiar y pegar)

1) Abrir una terminal y clonar el repo (si tienes el ZIP, extraerlo)
```bash
cd ~
mkdir proyectos && cd proyectos
# si clonás desde GitHub: git clone <TU_REPO_URL>
# si usás el ZIP, extraer la carpeta veterinaria-project aquí
cd veterinaria-project
```

2) Instalar dependencias
```bash
npm install
```

3) En la terminal A: arrancar json-server (simula la API)
```bash
npm run server
# json-server correrá por defecto en http://localhost:3001
```

4) En la terminal B: arrancar la app React
```bash
npm run dev
# abrir http://localhost:5173 en tu navegador
```

## Usuarios de prueba (están en db.json)
- admin@vet.com / admin123  (role: admin)
- vet1@vet.com / vet123     (role: veterinario)

## Endpoints principales (json-server)
- GET /pacientes
- GET /turnos?_expand=paciente  (json-server _expand no funciona si no hay relaciones; usamos pacienteId)
- GET /usuarios
- POST /turnos, PUT /pacientes/:id, DELETE /usuarios/:id, etc.

## Notas para la defensa oral
Debe explicar (temario del parcial): uso de useState/useEffect, promesas, Axios o fetch, react-router-dom, rutas protegidas, estructura de carpetas y servicios. El archivo `Requisitos_Final_Prog3_Veterinaria_UTN_Trancas_2025.docx` contiene la lista formal de requisitos.
