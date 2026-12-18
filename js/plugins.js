/* Café Andino - Activación de plugins jQuery
   Plugins: 1) Slick (carrusel de cafés)  2) jQuery Validation (formulario)  3) SweetAlert2 (aviso de reserva)
   jQuery se carga UNA sola vez en cada página y siempre antes de este archivo. */
$(document).ready(function () {

  // PLUGIN 1: Slick - carrusel de tarjetas de productos (solo existe en index.html)
  if ($('.cafes-slider').length) {
    $('.cafes-slider').slick({
      slidesToShow: 3, slidesToScroll: 1, dots: true, arrows: true,
      autoplay: true, autoplaySpeed: 3000,
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } }
      ]
    });
  }

  // Solo la página de contacto tiene el formulario
  if (!$('#formReserva').length) { return; }

  // La fecha mínima de recojo es hoy
  $('#fecha').attr('min', new Date().toISOString().split('T')[0]);

  // Regla propia: nombre solo con letras y espacios
  $.validator.addMethod('soloLetras', function (valor, el) {
    return this.optional(el) || /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(valor);
  }, 'Usa solo letras y espacios.');

  // PLUGIN 2: jQuery Validation - reglas y mensajes, con estilos de Bootstrap
  $('#formReserva').validate({
    errorElement: 'div', errorClass: 'is-invalid', validClass: 'is-valid',
    errorPlacement: function (error, el) {
      error.addClass('invalid-feedback');
      if (el.attr('type') === 'radio') { error.insertAfter(el.closest('.opciones')); }
      else { error.insertAfter(el); }
    },
    rules: {
      nombre:   { required: true, minlength: 3, maxlength: 60, soloLetras: true },
      correo:   { required: true, email: true },
      telefono: { required: true, digits: true, minlength: 9, maxlength: 9 },
      fecha:    { required: true },
      cafe:     { required: true },
      cantidad: { required: true, digits: true, min: 1, max: 20 }
    },
    messages: {
      nombre:   { required: 'Escribe tu nombre.', minlength: 'Mínimo 3 letras.' },
      correo:   { required: 'Escribe tu correo.', email: 'Correo no válido.' },
      telefono: { required: 'Escribe tu teléfono.', digits: 'Solo números.', minlength: 'Deben ser 9 dígitos.', maxlength: 'Deben ser 9 dígitos.' },
      fecha:    { required: 'Elige la fecha de recojo.' },
      cafe:     { required: 'Selecciona un café.' },
      cantidad: { required: 'Indica la cantidad.', min: 'Mínimo 1 bolsa.', max: 'Máximo 20 bolsas.' }
    },
    // PLUGIN 3: SweetAlert2 - ventana de confirmación cuando el formulario es válido
    submitHandler: function (form) {
      Swal.fire({
        icon: 'success', title: '¡Reserva enviada!',
        html: 'Gracias, <b>' + $('#nombre').val() + '</b>.<br>Te esperamos el ' + $('#fecha').val() + ' en San Isidro.',
        confirmButtonColor: '#a85f1f'
      }).then(function () {
        form.reset();
        $(form).find('.is-valid, .is-invalid').removeClass('is-valid is-invalid');
      });
    }
  });
});
