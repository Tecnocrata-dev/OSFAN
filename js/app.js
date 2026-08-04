/* ==========================================================================
   OSFAN — Interacciones del sitio
   ========================================================================== */
(function () {
  'use strict';

  var CORREO = 'osfantj@gmail.com';
  var WA = '526643297533';

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------------------------------------------------------------
     0. Elementos flotantes (WhatsApp y volver arriba)
        Se generan aquí para no repetir el mismo bloque en cada página.
     --------------------------------------------------------------- */
  var ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg>';

  if (!$('.flotante-wa')) {
    var enlaceWa = document.createElement('a');
    enlaceWa.className = 'flotante-wa';
    enlaceWa.href = 'https://wa.me/' + WA;
    enlaceWa.target = '_blank';
    enlaceWa.rel = 'noopener';
    enlaceWa.setAttribute('aria-label', 'Escribir por WhatsApp');
    enlaceWa.innerHTML = ICONO_WA;
    document.body.appendChild(enlaceWa);
  }

  if (!$('.arriba')) {
    var subir = document.createElement('button');
    subir.className = 'arriba';
    subir.type = 'button';
    subir.setAttribute('aria-label', 'Volver arriba');
    subir.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
    document.body.appendChild(subir);
  }

  /* ---------------------------------------------------------------
     1. Header: compacto al hacer scroll + barra de progreso
     --------------------------------------------------------------- */
  var header = $('.header');
  var barra = $('.progreso-scroll');
  var btnArriba = $('.arriba');

  function alScroll() {
    var y = window.pageYOffset;

    if (header) header.classList.toggle('compacto', y > 40);
    if (btnArriba) btnArriba.classList.toggle('visible', y > 500);

    if (barra) {
      var alto = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.width = (alto > 0 ? (y / alto) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', alScroll, { passive: true });
  alScroll();

  if (btnArriba) {
    btnArriba.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------------
     2. Menú móvil
     --------------------------------------------------------------- */
  var hamburguesa = $('.hamburguesa');
  var navMovil = $('.nav-movil');

  if (hamburguesa && navMovil) {
    hamburguesa.addEventListener('click', function () {
      var abierto = navMovil.classList.toggle('abierto');
      hamburguesa.classList.toggle('activa', abierto);
      hamburguesa.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      document.body.style.overflow = abierto ? 'hidden' : '';
    });

    $$('a', navMovil).forEach(function (a) {
      a.addEventListener('click', function () {
        navMovil.classList.remove('abierto');
        hamburguesa.classList.remove('activa');
        hamburguesa.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMovil.classList.contains('abierto')) {
        hamburguesa.click();
      }
    });
  }

  /* ---------------------------------------------------------------
     3. Marcar el enlace activo del menú
     --------------------------------------------------------------- */
  var pagina = location.pathname.split('/').pop() || 'index.html';
  $$('.nav a, .nav-movil a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href === pagina || (pagina === 'index.html' && href === 'index.html')) {
      a.classList.add('activo');
    }
  });

  /* ---------------------------------------------------------------
     4. Revelar elementos al hacer scroll
     --------------------------------------------------------------- */
  var revelables = $$('.revelar');
  if ('IntersectionObserver' in window && revelables.length) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revelables.forEach(function (el) { obs.observe(el); });

    // Red de seguridad: si a los 2 s no se reveló nada, se apaga el efecto para
    // que el contenido nunca quede invisible.
    setTimeout(function () {
      if (!document.querySelector('.revelar.visible')) {
        document.documentElement.classList.remove('js');
      }
    }, 2000);
  } else {
    revelables.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------------------------------------------------------------
     5. Contadores animados
     --------------------------------------------------------------- */
  var contadores = $$('[data-contador]');
  if ('IntersectionObserver' in window && contadores.length) {
    var obsC = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        obsC.unobserve(e.target);

        var el = e.target;
        var meta = parseFloat(el.getAttribute('data-contador'));
        var sufijo = el.getAttribute('data-sufijo') || '';
        var inicio = null;
        var dur = 1500;

        function paso(t) {
          if (inicio === null) inicio = t;
          var p = Math.min((t - inicio) / dur, 1);
          var suave = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(meta * suave) + sufijo;
          if (p < 1) requestAnimationFrame(paso);
        }
        requestAnimationFrame(paso);
      });
    }, { threshold: 0.5 });
    contadores.forEach(function (el) { obsC.observe(el); });
  }

  /* ---------------------------------------------------------------
     6. Pestañas (servicios)
     --------------------------------------------------------------- */
  $$('[data-pestanas]').forEach(function (grupo) {
    var botones = $$('.pestana', grupo);
    var paneles = $$('.panel', grupo.parentNode);

    botones.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var destino = btn.getAttribute('data-destino');
        botones.forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('activa', act);
          b.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        paneles.forEach(function (p) {
          p.classList.toggle('activo', p.id === destino);
        });
      });
    });
  });

  // Abrir una pestaña concreta si llega por #ancla (ej. servicios.html#refrigeracion)
  if (location.hash) {
    var objetivo = $('.pestana[data-destino="' + location.hash.slice(1) + '"]');
    if (objetivo) objetivo.click();
  }

  /* ---------------------------------------------------------------
     7. Acordeón
     --------------------------------------------------------------- */
  $$('.acordeon__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acordeon__item');
      var cuerpo = $('.acordeon__cuerpo', item);
      var abierto = item.classList.contains('abierto');

      // Cierra los hermanos del mismo acordeón
      var padre = item.parentNode;
      $$('.acordeon__item', padre).forEach(function (otro) {
        otro.classList.remove('abierto');
        var c = $('.acordeon__cuerpo', otro);
        if (c) c.style.maxHeight = null;
        var b = $('.acordeon__btn', otro);
        if (b) b.setAttribute('aria-expanded', 'false');
      });

      if (!abierto) {
        item.classList.add('abierto');
        cuerpo.style.maxHeight = cuerpo.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------------
     8. Comparador antes / después
     --------------------------------------------------------------- */
  $$('.comparador').forEach(function (comp) {
    var despues = $('.comparador__cara--despues', comp);
    var linea = $('.comparador__linea', comp);
    var tirador = $('.comparador__tirador', comp);
    var arrastrando = false;

    function mover(x) {
      var caja = comp.getBoundingClientRect();
      var p = ((x - caja.left) / caja.width) * 100;
      p = Math.max(0, Math.min(100, p));
      despues.style.clipPath = 'inset(0 0 0 ' + p + '%)';
      linea.style.left = p + '%';
      tirador.style.left = p + '%';
    }

    comp.addEventListener('pointerdown', function (e) {
      arrastrando = true;
      mover(e.clientX);
      try { comp.setPointerCapture(e.pointerId); } catch (err) { /* sin captura, igual funciona */ }
    });
    comp.addEventListener('pointermove', function (e) {
      if (arrastrando) mover(e.clientX);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      comp.addEventListener(ev, function () { arrastrando = false; });
    });
    // También reacciona al pasar el cursor por encima (escritorio)
    comp.addEventListener('mousemove', function (e) {
      if (!arrastrando && window.matchMedia('(hover: hover)').matches) mover(e.clientX);
    });
  });

  /* ---------------------------------------------------------------
     9. Filtros de proyectos
     --------------------------------------------------------------- */
  var filtros = $$('.filtro');
  if (filtros.length) {
    filtros.forEach(function (f) {
      f.addEventListener('click', function () {
        var cat = f.getAttribute('data-filtro');
        filtros.forEach(function (o) { o.classList.toggle('activo', o === f); });

        $$('.proyecto').forEach(function (p) {
          var muestra = cat === 'todos' || p.getAttribute('data-categoria') === cat;
          p.classList.toggle('oculto', !muestra);
        });
      });
    });
  }

  /* ---------------------------------------------------------------
     10. Zona de archivos (nombres para referencia en el correo)
     --------------------------------------------------------------- */
  $$('.zona-archivos').forEach(function (zona) {
    var input = $('input[type="file"]', zona.parentNode) || $('input[type="file"]', zona);
    var lista = $('.lista-archivos', zona.parentNode);
    if (!input) return;

    zona.addEventListener('click', function () { input.click(); });
    zona.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
    });

    ['dragenter', 'dragover'].forEach(function (ev) {
      zona.addEventListener(ev, function (e) { e.preventDefault(); zona.classList.add('encima'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      zona.addEventListener(ev, function (e) { e.preventDefault(); zona.classList.remove('encima'); });
    });
    zona.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        pintar();
      }
    });
    input.addEventListener('change', pintar);

    function pintar() {
      if (!lista) return;
      lista.innerHTML = '';
      Array.prototype.forEach.call(input.files, function (f) {
        var li = document.createElement('li');
        li.textContent = '📎 ' + f.name + ' (' + Math.round(f.size / 1024) + ' KB)';
        lista.appendChild(li);
      });
    }
  });

  /* ---------------------------------------------------------------
     11. Formulario por pasos (cotización)
     --------------------------------------------------------------- */
  var multipaso = $('[data-multipaso]');
  if (multipaso) {
    var pasos = $$('.paso-form', multipaso);
    var bolas = $$('.progreso__paso');
    var botonesSig = $$('[data-siguiente]', multipaso);
    var botonesAnt = $$('[data-anterior]', multipaso);
    var indice = 0;

    function pintarPaso() {
      pasos.forEach(function (p, i) { p.classList.toggle('activo', i === indice); });
      bolas.forEach(function (b, i) {
        b.classList.toggle('activo', i === indice);
        b.classList.toggle('completo', i < indice);
      });
      // El botón "Anterior" del primer paso no tiene a dónde regresar
      botonesAnt.forEach(function (b) {
        b.style.visibility = indice === 0 ? 'hidden' : 'visible';
      });
      if (indice === pasos.length - 1) pintarResumen();
    }

    function validaPaso(i) {
      var ok = true;
      $$('[required]', pasos[i]).forEach(function (campo) {
        var grupo = campo.closest('.campo');
        var valido = campo.type === 'radio'
          ? !!multipaso.querySelector('input[name="' + campo.name + '"]:checked')
          : campo.checkValidity() && campo.value.trim() !== '';
        if (grupo) grupo.classList.toggle('con-error', !valido);
        if (!valido && ok) { ok = false; campo.focus(); }
      });
      return ok;
    }

    function valor(nombre) {
      var el = multipaso.querySelector('[name="' + nombre + '"]');
      if (el && el.type === 'radio') {
        var m = multipaso.querySelector('input[name="' + nombre + '"]:checked');
        return m ? m.value : '—';
      }
      return el && el.value.trim() ? el.value.trim() : '—';
    }

    function pintarResumen() {
      var dl = $('#resumen-cotizacion');
      if (!dl) return;
      var campos = [
        ['Tipo de cliente', 'tipo_cliente'],
        ['Servicio', 'servicio'],
        ['Nombre', 'nombre'],
        ['Teléfono', 'telefono'],
        ['Correo', 'correo'],
        ['Dirección', 'direccion'],
        ['Descripción', 'mensaje']
      ];
      dl.innerHTML = '';
      campos.forEach(function (c) {
        var dt = document.createElement('dt'); dt.textContent = c[0];
        var dd = document.createElement('dd'); dd.textContent = valor(c[1]);
        dl.appendChild(dt); dl.appendChild(dd);
      });

      var input = multipaso.querySelector('input[type="file"]');
      if (input && input.files.length) {
        var dt2 = document.createElement('dt'); dt2.textContent = 'Fotos';
        var dd2 = document.createElement('dd');
        dd2.textContent = input.files.length + ' archivo(s) seleccionado(s)';
        dl.appendChild(dt2); dl.appendChild(dd2);
      }
    }

    botonesSig.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!validaPaso(indice)) return;
        indice = Math.min(indice + 1, pasos.length - 1);
        pintarPaso();
        multipaso.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    botonesAnt.forEach(function (btn) {
      btn.addEventListener('click', function () {
        indice = Math.max(indice - 1, 0);
        pintarPaso();
        multipaso.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Limpia el estado de error al corregir
    $$('input, select, textarea', multipaso).forEach(function (c) {
      c.addEventListener('input', function () {
        var g = c.closest('.campo');
        if (g) g.classList.remove('con-error');
      });
      c.addEventListener('change', function () {
        var g = c.closest('.campo');
        if (g) g.classList.remove('con-error');
      });
    });

    pintarPaso();
  }

  /* ---------------------------------------------------------------
     12. Envío de formularios
         Sin servidor: se arma un correo dirigido a OSFAN con todos
         los datos. El botón de WhatsApp manda lo mismo por chat.
     --------------------------------------------------------------- */
  function datosDelFormulario(form) {
    var lineas = [];
    $$('input, select, textarea', form).forEach(function (campo) {
      if (!campo.name || campo.type === 'file') return;
      if ((campo.type === 'radio' || campo.type === 'checkbox') && !campo.checked) return;
      var etiqueta = campo.getAttribute('data-etiqueta') || campo.name.replace(/_/g, ' ');
      var v = campo.value.trim();
      if (v) lineas.push(etiqueta.charAt(0).toUpperCase() + etiqueta.slice(1) + ': ' + v);
    });

    var file = form.querySelector('input[type="file"]');
    if (file && file.files.length) {
      var nombres = Array.prototype.map.call(file.files, function (f) { return f.name; }).join(', ');
      lineas.push('Fotos adjuntas por el cliente: ' + nombres + ' (recordar adjuntarlas al correo)');
    }
    return lineas.join('\n');
  }

  function validaTodo(form) {
    var ok = true;
    $$('[required]', form).forEach(function (campo) {
      var grupo = campo.closest('.campo');
      var valido = campo.type === 'radio'
        ? !!form.querySelector('input[name="' + campo.name + '"]:checked')
        : campo.checkValidity() && campo.value.trim() !== '';
      if (grupo) grupo.classList.toggle('con-error', !valido);
      if (!valido && ok) { ok = false; campo.focus(); }
    });
    return ok;
  }

  $$('form[data-envio]').forEach(function (form) {
    var aviso = $('.aviso', form);

    // Apagamos la validación nativa para usar nuestros propios mensajes en español
    // (checkValidity sigue funcionando desde el JS).
    form.noValidate = true;

    $$('input, select, textarea', form).forEach(function (c) {
      var limpiar = function () {
        var g = c.closest('.campo');
        if (g) g.classList.remove('con-error');
      };
      c.addEventListener('input', limpiar);
      c.addEventListener('change', limpiar);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validaTodo(form)) return;

      var asunto = form.getAttribute('data-asunto') || 'Solicitud desde el sitio web';
      var cuerpo = datosDelFormulario(form);

      window.location.href = 'mailto:' + CORREO +
        '?subject=' + encodeURIComponent(asunto) +
        '&body=' + encodeURIComponent(cuerpo + '\n\n— Enviado desde osfan (sitio web)');

      if (aviso) {
        aviso.classList.add('visible');
        aviso.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    // Alternativa: mandar lo mismo por WhatsApp
    var btnWa = $('[data-enviar-wa]', form);
    if (btnWa) {
      btnWa.addEventListener('click', function () {
        if (!validaTodo(form)) return;
        var texto = 'Hola OSFAN, solicito lo siguiente:\n\n' + datosDelFormulario(form);
        window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
      });
    }
  });

  /* ---------------------------------------------------------------
     13. Prellenar el servicio si llega por ?servicio=...
     --------------------------------------------------------------- */
  var params = new URLSearchParams(location.search);
  var servicioParam = params.get('servicio');
  if (servicioParam) {
    var select = document.querySelector('select[name="servicio"]');
    if (select) {
      $$('option', select).forEach(function (o) {
        if (o.value.toLowerCase() === servicioParam.toLowerCase()) select.value = o.value;
      });
    }
    var radio = document.querySelector('input[name="servicio"][value="' + servicioParam + '"]');
    if (radio) radio.checked = true;
  }

  /* ---------------------------------------------------------------
     14. Año actual en el pie
     --------------------------------------------------------------- */
  $$('[data-anio]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

})();
