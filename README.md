<div align="center">

# ViaSegura

**Plataforma interactiva de educación, normativa y seguridad vial en Colombia**

[![Demo en Vivo](https://img.shields.io/badge/Demo_en_Vivo-via--segura.vercel.app-facc15?style=for-the-badge&logo=vercel&logoColor=000000)](https://via-segura.vercel.app/)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=000000)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=ffffff)](https://tailwindcss.com/)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-10b981?style=for-the-badge)](LICENSE)

[Explorar Plataforma](https://via-segura.vercel.app/) · [Simulador Vial](https://via-segura.vercel.app/evaluaciones) · [Estadísticas ANSV](https://via-segura.vercel.app/estadisticas)

</div>

---

## Acerca del proyecto

**ViaSegura** es una aplicación web moderna diseñada para fomentar una cultura de conducción responsable en Colombia. Reúne en un solo entorno digital la normativa del **Código Nacional de Tránsito (Ley 769 de 2002)**, guías prácticas de conducción defensiva para motociclistas y conductores de automóvil, un simulador de evaluación tipo examen y paneles estadísticos actualizados con cifras oficiales.

La interfaz cuenta con soporte nativo para **tema oscuro y tema claro**, navegación fluida con carga diferida (*code splitting*) y animaciones optimizadas en GPU.

---

## Características principales

### Inicio y Experiencia Visual
- **Composición Bento Grid:** Accesos directos diferenciados por categoría de vehículo (**Motocicleta** y **Automóvil**) y módulos de aprendizaje.
- **Tema Oscuro / Claro persistente:** Conmutador en tiempo real sincronizado con `localStorage` y prevención de parpadeo (*FOUC*) antes de hidratar React.
- **Rendimiento y Accesibilidad:** Fondo arquitectónico acelerado por hardware y soporte automático para `prefers-reduced-motion`.

### Teoría Vial (`Motocicleta` y `Automóvil`)
- Selector segmentado con transición animada entre **Categoría A1/A2** y **Categoría B**.
- Navegación lateral *sticky* con barra de progreso de lectura por módulo:
  1. **Normas Generales:** Ley 769 de 2002, equipamiento obligatorio y restricciones por ciudad (Bogotá, Medellín, Cali).
  2. **Señales y Semáforos:** Clasificación reglamentaria, preventiva, informativa y demarcación horizontal.
  3. **Conducción Defensiva:** Ergonomía, regla de los 3 segundos, frenado seguro, toma de curvas y conducción bajo lluvia, niebla o noche.
  4. **Mantenimiento Preventivo y RTM:** Inspección pre-operacional diaria, plan por kilometraje y requisitos en CDA.
  5. **Licencias y Documentos:** Requisitos por categoría, SOAT, licencia de tránsito y revisión técnico-mecánica.
  6. **Infracciones Comunes:** Niveles de gravedad, sanciones económicas, inmovilización y reincidencia.

### Simulador de Evaluaciones
- Tres bancos temáticos independientes: **Normativa General**, **Motocicleta** y **Automóvil**.
- Generación aleatoria de **10 preguntas** por intento mediante algoritmo *Fisher-Yates*.
- Barra superior fija con progreso en tiempo real y navegador rápido entre preguntas.
- Calificación inmediata con indicador circular y revisión detallada filtrable (*Todas* vs. *Por reforzar*).

### Tips de Conducción Segura
- Más de **60 consejos prácticos** organizados en 7 categorías: *General*, *Lluvia*, *Motociclistas*, *Automóvil*, *Mantenimiento*, *Horario* y *Planificación*.
- Buscador instantáneo por palabra clave (en categoría actual o global) y filtro de **Alta Prioridad**.

### Estadísticas Nacionales (ANSV / ONSV)
- Panel visual construido con **Recharts** basado en reportes de la **Agencia Nacional de Seguridad Vial** (corte Q1 2025):
  - **8.271** fallecidos registrados en 2024 (descenso frente a 8.546 en 2023).
  - **61,35%** de las víctimas corresponden a motociclistas.
  - **98 vidas salvadas** durante el primer trimestre de 2025 (-5% interanual).
  - **44%** de las víctimas fatales tienen entre 15 y 35 años.
  - Desglose histórico (2017–2024), distribución por actor vial, avances territoriales y causas principales de siniestralidad.

---

## Stack tecnológico

| Tecnología | Propósito en el proyecto |
| :--- | :--- |
| **React + Vite** | Arquitectura de componentes `.jsx`, compilación ultrarrápida y división de bundles (`manualChunks`). |
| **Tailwind CSS v4** | Sistema de diseño basado en tokens semánticos (`@theme`) con soporte dual oscuro/claro. |
| **Framer Motion** | Microinteracciones, transiciones de vista, barra de progreso de lectura y pestañas con `layoutId`. |
| **Recharts** | Gráficos responsivos de barras, líneas y anillo (*donut*) con tooltips adaptativos. |
| **React Router DOM** | Enrutamiento SPA con carga diferida (`React.lazy` + `Suspense`) y restauración de scroll. |
| **Lucide React** | Sistema de iconografía vectorial consistente. |
| **Vercel** | Hosting, enrutamiento SPA (`vercel.json`), SEO técnico y analítica web (`@vercel/analytics`). |

---

## Estructura del proyecto

```text
ViaSegura/
├── public/
│   ├── favicon.svg                 # Isotipo vectorial en tema oscuro
│   ├── og-image.png                # Banner Open Graph (1200x630)
│   ├── robots.txt                  # Reglas de rastreo para buscadores
│   └── sitemap.xml                 # Mapa del sitio para indexación
├── src/
│   ├── assets/                     # Recursos visuales optimizados
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AmbientBackground.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Header.jsx
│   │   └── ui/
│   │       └── ViaSeguraIcon.jsx
│   ├── data/
│   │   └── questions.js            # Banco de preguntas por categoría
│   ├── hooks/
│   │   └── usePageMeta.js          # Gestión dinámica de título y meta tags
│   ├── pages/
│   │   ├── teoria/
│   │   │   ├── TeoriaCarro.jsx
│   │   │   └── TeoriaMoto.jsx
│   │   ├── Estadisticas.jsx
│   │   ├── Evaluaciones.jsx
│   │   ├── Home.jsx
│   │   ├── Teoria.jsx
│   │   └── Tips.jsx
│   ├── utils/
│   │   └── cn.js                   # Utilidad clsx + tailwind-merge
│   ├── App.jsx                     # Rutas y layout principal
│   ├── index.css                   # Tokens @theme y estilos base Tailwind v4
│   └── main.jsx                    # Punto de entrada de la aplicación
├── index.html                      # Metadatos SEO, Open Graph y JSON-LD
├── package.json
├── vercel.json                     # Rewrites SPA y cabeceras de caché/seguridad
└── vite.config.js                  # Configuración de Vite y división de chunks
```

---

## Instalación y desarrollo local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/YersonRodriguez2005/ViaSegura.git
   cd ViaSegura
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Compilar para producción y previsualizar:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Despliegue

El proyecto está configurado para despliegue continuo en **Vercel** en [https://via-segura.vercel.app/](https://via-segura.vercel.app/). El archivo `vercel.json` gestiona las redirecciones hacia `index.html` para soportar rutas directas en React Router y aplica cabeceras de caché inmutable sobre `/assets/`.

---

## Autor

**Yerson Rodríguez**  
Desarrollador Full Stack

- **LinkedIn:** [linkedin.com/in/yerson-rodriguez](https://www.linkedin.com/in/yerson-rodriguez/)
- **GitHub:** [github.com/YersonRodriguez2005](https://github.com/YersonRodriguez2005)

---

## Fuentes y agradecimientos

- **Agencia Nacional de Seguridad Vial (ANSV)** y **Observatorio Nacional de Seguridad Vial (ONSV)** — Boletines estadísticos oficiales de siniestralidad vial en Colombia.
- **Código Nacional de Tránsito Terrestre de Colombia** — Ley 769 de 2002 y normativa reglamentaria vigente.

---

## Licencia

Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo `LICENSE` para más información.