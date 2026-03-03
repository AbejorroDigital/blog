$(document).ready(function () {
    // Inicializar modales de Materialize
    $('.modal').modal();

    let entradasOrdenadas = []; // Se llenará con la respuesta del servidor
    let postsMostrados = 0;
    const postsPorPagina = 6;

    // 1. FUNCIÓN PARA CARGAR DATOS DESDE EL ARCHIVO JSON (ÍNDICE)
    async function obtenerEntradas() {
        try {
            const respuesta = await fetch('js/blog_index.json');
            if (!respuesta.ok) throw new Error('Error al cargar el archivo de índice del blog');

            // Recibimos los datos y los invertimos para tener los más recientes primero
            const datos = await respuesta.json();
            entradasOrdenadas = datos.reverse();

            // Si hay datos, renderizamos el primer bloque
            if (entradasOrdenadas.length > 0) {
                renderizarBloque();
            }
        } catch (error) {
            console.error("Error al obtener las entradas:", error);
            $('#contenedor-blog').html('<p class="center">Error al cargar la bitácora. Inténtalo más tarde.</p>');
        }
    }

    // 2. FUNCIÓN PARA RENDERIZAR LOS BLOQUES (TARJETAS)
    function renderizarBloque() {
        const $contenedor = $('#contenedor-blog');

        // Obtenemos el siguiente segmento del array
        const siguienteBloque = entradasOrdenadas.slice(postsMostrados, postsMostrados + postsPorPagina);

        siguienteBloque.forEach(post => {
            const cardHTML = `
                <div class="col s12 m6 l4">
                    <div class="card hoverable blog-card">
                        <div class="card-image blog-card-image">
                            <img src="${post.imagen}" alt="${post.titulo}">
                            <span class="card-title">${post.categoria}</span>
                        </div>
                        <div class="card-content blog-card-content">
                            <span class="blog-card-title">${post.titulo}</span>
                            <p class="blog-card-date">${post.fecha}</p>
                            <p class="blog-card-summary">${post.resumen}</p>
                        </div>
                        <div class="card-action blog-card-action">
                            <a href="#" class="btn-leer" data-id="${post.id}">LEER MÁS</a>
                        </div>
                    </div>
                </div>
            `;
            $contenedor.append(cardHTML);
        });

        postsMostrados += siguienteBloque.length;

        // Ocultar botón si ya no hay más posts que mostrar
        if (postsMostrados >= entradasOrdenadas.length) {
            $('#seccion-ver-mas').hide();
        }
    }

    // 3. EVENTO PARA EL BOTÓN "CARGAR MÁS"
    $('#btn-cargar-mas').on('click', function () {
        renderizarBloque();
    });

    // 4. LÓGICA DEL MODAL (CARGAR POST COMPLETO BAJO DEMANDA)
    $(document).on('click', '.btn-leer', async function (e) {
        e.preventDefault();
        const id = $(this).data('id');

        try {
            // Buscamos los datos básicos en el array cargado (opcional, por si acaso)
            const postBasico = entradasOrdenadas.find(item => item.id == id);

            // Obtenemos el contenido individual del post
            const respuesta = await fetch(`js/posts/${id}.json`);
            if (!respuesta.ok) throw new Error(`Error al cargar el post ${id}`);

            const postData = await respuesta.json();

            // Mostramos los datos en el modal
            $('#modal-titulo').text(postData.titulo || (postBasico ? postBasico.titulo : ''));
            $('#modal-fecha').text(postData.fecha || (postBasico ? postBasico.fecha : ''));
            $('#modal-cuerpo').html(postData.contenidoFull);
            $('#modal-lectura').modal('open');
        } catch (error) {
            console.error("Error al abrir el post:", error);
            $('#modal-titulo').text("Error");
            $('#modal-cuerpo').html("<p>No se pudo cargar el artículo. Por favor, intenta de nuevo más tarde.</p>");
            $('#modal-lectura').modal('open');
        }
    });

    // INICIO: Llamada inicial para traer los datos
    obtenerEntradas();
});