/**
 * Aplicación Servicios de TI de Juárez
 * Manejo de selección de servicios y filtrado de consultores
 */

$(document).ready(function () {
    // ============================================
    // 1. Variables y estado global
    // ============================================
    const $servicios = $('#servicios li');
    const $consultores = $('#consultores li');
    const $noConsultores = $('#no-consultores');
    let servicioSeleccionado = null;

    // ============================================
    // 2. Función para actualizar contadores
    // ============================================
    function actualizarContadores() {
        $servicios.each(function () {
            const $servicio = $(this);
            const servicio = $servicio.data('servicio');
            // Contar consultores que tienen este servicio
            const count = $consultores.filter(function () {
                return $(this).data('servicio') === servicio;
            }).length;
            // Actualizar el badge
            $servicio.find('.badge').text(count);
        });
    }

    // ============================================
    // 3. Función para filtrar consultores
    // ============================================
    function filtrarConsultores(servicio) {
        let visibleCount = 0;
        const isFiltering = servicio !== null;

        $consultores.each(function () {
            const $item = $(this);
            const servicioItem = $item.data('servicio');

            // Comparar servicios (case-sensitive)
            if (!isFiltering || servicioItem === servicio) {
                // Usar removeClass('d-none') en lugar de show()
                $item.removeClass('d-none');
                visibleCount++;
            } else {
                // Usar addClass('d-none') en lugar de hide()
                $item.addClass('d-none');
            }
        });

        // Mostrar/ocultar mensaje de "sin consultores"
        if (visibleCount === 0 && isFiltering) {
            $noConsultores.removeClass('d-none');
        } else {
            $noConsultores.addClass('d-none');
        }

        // Actualizar contadores después de filtrar
        actualizarContadores();

        console.log(`📊 Filtrado por "${servicio || 'todos'}": ${visibleCount} consultores visibles`);
        console.log(`📋 Total consultores: ${$consultores.length}`);
    }

    // ============================================
    // 4. Función para depuración
    // ============================================
    function mostrarDistribucion() {
        console.log('📋 Distribución de consultores por servicio:');
        $servicios.each(function() {
            const servicio = $(this).data('servicio');
            const count = $consultores.filter(function() {
                return $(this).data('servicio') === servicio;
            }).length;
            console.log(`  - "${servicio}": ${count} consultores`);
        });
    }

    // ============================================
    // 5. Evento click en servicios
    // ============================================
    $servicios.on('click', function (e) {
        const $this = $(this);
        const servicio = $this.data('servicio');

        // Si el servicio ya está activo, deseleccionar
        if ($this.hasClass('active')) {
            $this.removeClass('active');
            servicioSeleccionado = null;
            filtrarConsultores(null);
            console.log('🔓 Filtro desactivado - Mostrando todos los consultores');
        } else {
            // Seleccionar el servicio
            $servicios.removeClass('active');
            $this.addClass('active');
            servicioSeleccionado = servicio;
            filtrarConsultores(servicio);
            console.log(`🔍 Filtro aplicado: "${servicio}"`);
        }
    });

    // ============================================
    // 6. Inicialización
    // ============================================
    // Mostrar todos los consultores al cargar
    filtrarConsultores(null);
    actualizarContadores();

    // Mostrar información en consola
    console.log('✅ Servicios de TI de Juárez - Aplicación cargada correctamente');
    console.log(`📊 Total de consultores: ${$consultores.length}`);
    console.log(`📊 Total de servicios: ${$servicios.length}`);
    mostrarDistribucion();

    // ============================================
    // 7. Soporte para teclado (accesibilidad)
    // ============================================
    $servicios.on('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            $(this).trigger('click');
        }
    });

    // ============================================
    // 8. Botón para resetear el filtro (opcional)
    // ============================================
    // Si haces doble clic en el encabezado de servicios, se resetea
    $('.card-header').on('dblclick', function() {
        $servicios.removeClass('active');
        servicioSeleccionado = null;
        filtrarConsultores(null);
        console.log('🔄 Filtro reseteado manualmente');
    });
});