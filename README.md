# 🧩 Formulario Multi-Paso (Multi Step Form)

Este proyecto implementa un **formulario multipasos dinámico** utilizando **Next, React Hook Form y Zustand**, diseñado para recopilar información estructurada de contratos de arrendamiento de forma progresiva, validada y persistente.

El formulario se divide en **pasos condicionales**, donde ciertos pasos o campos se muestran u ocultan según las respuestas del usuario.

---

## 📄 Vista previa del documento en tiempo real

El formulario incluye una **vista previa del contrato en tiempo real**, la cual se actualiza automáticamente a medida que el usuario completa los campos del formulario.

Mientras el usuario escribe o selecciona opciones:

- Los datos ingresados se reflejan inmediatamente en el documento
- No es necesario enviar ni avanzar pasos para ver los cambios
- El contenido del contrato se construye progresivamente
- Los campos no completados se muestran con valores de relleno visual

Esto permite al usuario **visualizar el resultado final del contrato** antes de completar todo el formulario.

---

## 🧠 Sincronización en tiempo real

La sincronización entre el formulario y el documento es completamente automática:

- Cada cambio en el formulario actualiza el estado global
- El documento consume ese mismo estado
- El contenido se re-renderiza instantáneamente
- No existen estados duplicados ni lógica adicional de sincronización

Gracias a este enfoque, el formulario y el documento permanecen siempre alineados.

---

## 🧩 Construcción progresiva del documento

El documento funciona como una **plantilla dinámica**, donde:

- Los datos del contrato se insertan automáticamente
- Los campos vacíos se representan con placeholders visibles
- El lenguaje del documento se adapta a la información ingresada
- El contenido sigue siendo legible incluso con información incompleta

Esto facilita la revisión del documento durante todo el proceso.

---

## ✨ Experiencia de usuario

La vista previa en tiempo real permite:

- Comprender el impacto de cada campo dentro del contrato
- Detectar errores de forma inmediata
- Reducir fricción al completar el formulario
- Generar mayor confianza en el resultado final

###### Sí amigo, la IA me ayudó a generar este readme XD