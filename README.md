# LWC - Datos Personales

Este repositorio contiene el componente **Lightning Web Component (LWC)** `datosPersonales`, diseñado para integrarse en Salesforce y consumir servicios Apex relacionados con datos académicos y personales de alumnos.  
El componente está preparado para ser reutilizable y escalable en diferentes instituciones educativas.

---

## 🚀 Características principales

- **Obtención de datos personales y académicos** vía métodos Apex.
- Manejo de múltiples entidades:  
  - Datos personales  
  - Notas  
  - Asistencias  
  - Pagos  
  - Horarios  
  - Documentos  
  - Matrícula y detalle de matrícula  
  - Trámites  
  - Situación académica
- **UI reactiva** mediante variables `@track` y `@api`.
- **Validaciones robustas**: verifica DNI, institución y unidad de negocio antes de ejecutar llamadas.
- **Manejo de errores** con fallback de datos simulados para asegurar continuidad en la experiencia del usuario.
- **Feedback visual**:
  - Uso de `lightning-spinner` controlado con `spinnerVisible`.
  - Notificaciones con `ShowToastEvent`.
- **Normalización de datos** para soportar variaciones en mayúsculas/minúsculas en respuestas del backend.

---

## 📂 Estructura de archivos

