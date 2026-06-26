# Servicios de TI de Juárez

Aplicación web para la empresa Servicios de TI de Juárez que muestra de forma interactiva los servicios ofrecidos y los consultores especializados en cada área.

### Link de visualización de la aplicación web:
https://sl2705.github.io/servicios-ti-empresa-dom/

## Descripción

La aplicación permite visualizar los servicios tecnológicos que ofrece la empresa y los consultores especializados en cada área. Al hacer clic en un servicio, se filtran automáticamente los consultores para mostrar solo aquellos que ofrecen ese servicio específico.

## Características

- Visualización de 4 servicios tecnológicos
- Lista de 8 consultores especializados
- Filtrado interactivo de consultores por servicio
- Diseño minimalista con paleta beige y verde oscuro
- Interfaz responsiva (Bootstrap 5)
- Contadores dinámicos en cada servicio
- Animaciones suaves al interactuar

## Servicios ofrecidos

1. **Desarrollo de Aplicaciones Web** - 2 consultores
2. **Mantenimiento a equipo de cómputo** - 2 consultores
3. **Actualización de Infraestructura de Red** - 2 consultores
4. **Hosting** - 2 consultores

## Consultores

- María González - Desarrollo de Aplicaciones Web
- Carlos Rodríguez - Desarrollo de Aplicaciones Web
- Ana Martínez - Mantenimiento a equipo de cómputo
- Luis Pérez - Mantenimiento a equipo de cómputo
- Laura Sánchez - Actualización de Infraestructura de Red
- Roberto Flores - Actualización de Infraestructura de Red
- Elena Torres - Hosting
- Javier Morales - Hosting

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- jQuery 3.6.0
- Bootstrap 5.3.0
- Font Awesome 6.4.0

## Funcionamiento

1. Al cargar la página, se muestran todos los servicios y consultores
2. Cada servicio muestra un contador con el número de consultores disponibles
3. Al hacer clic en un servicio:
   - El servicio se resalta (fondo verde oscuro)
   - Los consultores se filtran para mostrar solo los que ofrecen ese servicio
   - Si no hay consultores, se muestra un mensaje informativo
4. Al hacer clic nuevamente en el servicio seleccionado, se deselecciona y se muestran todos los consultores

## Manipulación del DOM

La aplicación utiliza las siguientes técnicas de manipulación del DOM:

- **Selección de elementos**: Selectores CSS con jQuery (`$('#servicios li')`)
- **Filtrado de elementos**: `$.each()` y `$.hide()` / `$.show()`
- **Adición/remoción de clases**: `addClass()`, `removeClass()`, `toggleClass()`
- **Obtención de atributos de datos**: `data()` para almacenar el servicio asociado
- **Actualización de contenido**: `text()` para actualizar contadores
- **Manejo de eventos**: `on('click')` y `on('keydown')` para accesibilidad
- **Efectos**: `show()`, `hide()` con transiciones CSS
- **DOM Traversal**: `siblings()`, `each()`, `find()`

## Autor

Victorino Triana Leonardo Antonio
