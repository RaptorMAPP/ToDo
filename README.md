# Lista de Tareas - React + Vite

## Descripción
Este proyecto corresponde a una mini aplicación web desarrollada con React y Vite.
La aplicación permite ingresar tareas, mostrarlas en una lista y eliminarlas mediante un botón.

El objetivo es aplicar conceptos básicos de React:
- Componentes
- Estado con useState
- Manejo de eventos
- Renderizado dinámico
- Estilos con CSS

## Funcionalidades
- Escribir una tarea en un campo de texto
- Agregar la tarea a la lista
- Visualizar las tareas en pantalla
- Eliminar tareas con un botón
- Mostrar el total de tareas registradas
- Cambio a modo oscuro

## Tecnologías utilizadas
- React
- Vite
- JavaScript
- HTML
- CSS

## Estructura de componentes
- App.jsx: componente principal, contiene el estado de la lista de tareas y la lógica general.
- TaskForm.jsx: componente encargado del formulario para ingresar nuevas tareas.
- TaskList.jsx: componente que muestra las tareas y permite eliminarlas.

## Flujo de la aplicación
1. El usuario escribe una tarea en el input.
2. Al enviar el formulario, la tarea se agrega al estado principal.
3. React renderiza nuevamente la lista con la nueva tarea.
4. Si el usuario presiona "Eliminar", la tarea se remueve del estado.
5. La interfaz se actualiza automáticamente.

## Decisiones de diseño
- Se utilizó una interfaz simple y limpia para facilitar la usabilidad.
- Se separó la lógica en componentes para mejorar la organización del código.
- Se usó useState porque es suficiente para manejar el estado de una aplicación pequeña.
- El diseño es responsivo para adaptarse a pantallas pequeñas.
- Se agrega un botón para cambiar entre modo oscuro y luz

## Prerequisitos de instalacion
- Pre - requisitos de instalación
  - Tener instalado node
  - Descargar desde github https://github.com/RaptorMAPP/ToDo
  - ejecutar en bash el comando
    - npm create vite@latest todo -- --template react


## Instalación y ejecución
- reemplazar archivos del directorio src
  - App.css
  - App.jsx
  - index.jsx
  - crear directorio components
    - copiar archivos TaskForm.jsx y TaskList.jsx

### Ejecutar en bash
npm run dev 
