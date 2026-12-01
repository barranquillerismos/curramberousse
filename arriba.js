// Botón "ir arriba": aparece tras desplazarse y regresa al inicio con desplazamiento suave.
// No requiere jQuery.
document.addEventListener('DOMContentLoaded', function () {
	var boton = document.querySelector('.ir-arriba');
	if (!boton) return;

	var UMBRAL = 300; // píxeles desplazados antes de mostrar el botón
	var reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function actualizar() {
		boton.classList.toggle('visible', window.scrollY > UMBRAL);
	}

	boton.addEventListener('click', function (e) {
		e.preventDefault();
		window.scrollTo({ top: 0, behavior: reducirMovimiento ? 'auto' : 'smooth' });
		if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
	});

	// Ajusta el margen de anclaje al alto real del índice fijo (varía en móviles)
	var indice = document.querySelector('.indice');
	function medirIndice() {
		if (indice) document.documentElement.style.setProperty('--indice-alto', indice.offsetHeight + 'px');
	}

	window.addEventListener('scroll', actualizar, { passive: true });
	window.addEventListener('resize', medirIndice);
	medirIndice();
	actualizar();
});
