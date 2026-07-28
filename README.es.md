# 🇨🇱 Indicadores Económicos de Chile — Visor Diario Banco Central

[![Angular 22](https://img.shields.io/badge/Angular-22%20Zoneless-DD0031?style=flat-square&logo=angular&logoColor=white)](https://github.com/Atelier-Busco)
[![Banco Central](https://img.shields.io/badge/Banco%20Central-Datos%20Abiertos-006633?style=flat-square)](https://si3.bcentral.cl)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

Un visor público e interactivo de los principales **Indicadores Financieros de Chile** (UF, Dólar, Euro, UTM, IPC, TPM), alimentado en tiempo real por la **API de Series de Tiempo del Banco Central de Chile** (`si3.bcentral.cl`). Construido con **Angular 22 CSR Zoneless** y un diseño **Light Mode Enterprise**.

🌐 **[English Version (Default)](README.md)** | **[Versión en Español](README.es.md)**

---

![Indicadores Económicos de Chile — Vista Previa](public/screenshot.png)

---

## ⚡ Propósito del Proyecto & Alcance

Este repositorio es un **demostrador público (*Showcase*)** desarrollado por **Atelier Busco** para mostrar el procesamiento en tiempo real de datos macroeconómicos sin exponer credenciales ni lógica privada.

### 📋 Lo que incluye este visor abierto:
- **Indicadores Diarios Oficiales:** Valores actualizados de UF, Dólar Observado, Euro, UTM, IPC y Tasa de Política Monetaria (TPM).
- **Seguridad en Variables de Entorno:** Credenciales aisladas en `.env` / `environment.ts` (cero secretos hardcodeados).
- **Resiliencia & Fallback:** Manejo de degradación elegante ante restricciones de CORS o límites de la API oficial.
- **Diseño Light Mode FinTech:** Interfaz limpia de alta visibilidad para auditoría y consulta diaria.

---

## 🛠️ Stack Tecnológico

| Componente | Tecnología |
| :--- | :--- |
| **Framework** | Angular 22 (CSR Standalone) |
| **Reactividad** | Angular Signals + Zoneless Change Detection (`provideZonelessChangeDetection`) |
| **Estilos** | Tailwind CSS (Light Mode B2B) |
| **Fuente de Datos** | API REST de Series de Tiempo del Banco Central de Chile (`si3.bcentral.cl/SieteRestWS`) |

---

## 🚀 Inicio Rápido

```bash
# 1. Clonar el repositorio
git clone https://github.com/Atelier-Busco/chile-indicadores-economicos-daily.git
cd chile-indicadores-economicos-daily

# 2. Instalar dependencias
npm install

# 3. Configurar credenciales (.env)
cp .env.example .env
# Reemplazar BANCO_CENTRAL_USER y BANCO_CENTRAL_PASS en src/environments/environment.example.ts

# 4. Ejecutar en desarrollo
npm run start
```

Abrir `http://localhost:4200/` en el navegador.

---

## 💼 ¿Buscas Inteligencia & Motores FinTech Enterprise?

Este visor expone las series diarias del **Banco Central**. Para empresas, FinTechs e instituciones que requieren:
- 📊 **Motores de conversión de divisas en tiempo real** con reajuste automático de UF/IPC.
- 🔔 **Modelos predictivos econométricos con IA** para inflación y reajustes contractuales.
- 🤖 **APIs de indexación automatizada de facturación** (`Prompt Engine API` + `Memory Service`).

Contacta a nuestro equipo en **[atelierbusco.com](https://atelierbusco.com)** o escríbenos a **[info@atelierbusco.com](mailto:info@atelierbusco.com)**.

---

> Construido por **[Atelier Busco](https://github.com/Atelier-Busco)** — *Socio técnico estratégico para founders y líderes de innovación.*
