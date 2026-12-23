(() => {
  'use strict';
  if (typeof cursosJisklab === 'undefined' || !window.HTMLDialogElement?.prototype.showModal) return;

  // Solo la plantilla fija usa HTML. Todos los mensajes y datos se insertan como texto.
  document.body.insertAdjacentHTML('beforeend', `
    <button type="button" class="jl-chat__abrir" aria-haspopup="dialog" aria-controls="chat-jl" aria-label="Abrir chat de JISKLAB">
      <img src="assets/img/jisklab-simbolo.webp" width="32" height="24" alt="">
      <span>¿Te ayudo?</span>
    </button>
    <dialog id="chat-jl" class="jl-chat" aria-labelledby="chat-titulo">
      <header class="jl-chat__cabecera">
        <span class="jl-chat__avatar"><img src="assets/img/jisklab-simbolo.webp" width="32" height="24" alt=""></span>
        <div><h2 id="chat-titulo">Chat JISKLAB</h2><p>Asistente virtual</p></div>
        <button type="button" class="jl-chat__reiniciar" aria-label="Reiniciar conversación" title="Reiniciar conversación">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5v5h5M3.5 10a8.5 8.5 0 1 1 1.8 7.5"/></svg>
        </button>
        <button type="button" class="jl-chat__cerrar" aria-label="Cerrar chat" title="Cerrar chat">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
        </button>
      </header>
      <div class="jl-chat__mensajes" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversación" tabindex="0"></div>
      <div class="jl-chat__base">
        <a class="jl-chat__asesor" target="_blank" rel="noopener noreferrer">Hablar por WhatsApp <span aria-hidden="true">↗</span></a>
        <form autocomplete="off">
          <input aria-label="Escribe tu consulta" placeholder="Escribe tu consulta…" maxlength="400" enterkeyhint="send" required>
          <button type="submit" aria-label="Enviar mensaje">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
          </button>
        </form>
      </div>
    </dialog>`);

  const abrir = document.querySelector('.jl-chat__abrir');
  const chat = document.querySelector('#chat-jl');
  const log = chat.querySelector('.jl-chat__mensajes');
  const campo = chat.querySelector('input');
  const asesor = chat.querySelector('.jl-chat__asesor');
  const pagina = location.pathname.split('/').pop().replace(/\.html$/, '');
  const cursos = Object.entries(cursosJisklab).map(([id, curso]) => ({ id, ...curso }));
  const areas = { ninos: 'Niños', generales: 'Generales', ingenieria: 'Ingeniería' };
  const lugares = {
    Arequipa: 'Av. Porongoche #207, Arequipa',
    Juliaca: 'Urb. La Rinconada, 2da etapa, B-20, Juliaca, Puno'
  };
  const principal = '51936981010';
  const boton = (texto, accion) => ({ texto, accion });
  const enlace = (texto, url) => ({ texto, url });
  const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').replace(/\b3 d\b/g, '3d').trim();
  const preventa = () => document.documentElement.classList.contains('preventa-activa');
  const inicio = () => preventa() || document.documentElement.classList.contains('inicio-activo');
  let actual, area, ciudad, servicio;
  const datosArea = clave => cursos.filter(c => c.area === clave);
  const ficha = curso => enlace('Ver curso', curso.id + '.html');
  const categorias = () => Object.keys(areas).map(k => boton(areas[k], () => grupo(k)));
  const opciones = lista => lista.map(c => boton(c.nombre, () => detalle(c)));

  function whatsapp(motivo, numero = principal) {
    const contexto = servicio || actual?.nombre || (area && 'cursos de ' + areas[area].toLowerCase());
    const sede = ciudad && area !== 'ingenieria' ? ' en ' + ciudad : '';
    const interes = contexto ? ' Me interesa ' + contexto + sede + '.' : '';
    return 'https://wa.me/' + numero + '?text=' + encodeURIComponent('Hola, JISKLAB.' + interes + ' ' + motivo);
  }

  function mensaje(texto, acciones = [], visitante = false) {
    const bloque = document.createElement('div');
    bloque.className = visitante ? 'jl-chat__usuario' : 'jl-chat__bot';
    const parrafo = document.createElement('p');
    parrafo.textContent = texto;
    bloque.append(parrafo);
    if (acciones.length) {
      const grupo = document.createElement('div');
      grupo.className = 'jl-chat__opciones';
      for (const item of acciones) {
        const control = document.createElement(item.url ? 'a' : 'button');
        control.textContent = item.texto;
        if (item.url) {
          control.href = item.url;
          if (item.url.startsWith('https:')) {
            control.target = '_blank';
            control.rel = 'noopener noreferrer';
          } else {
            control.addEventListener('click', event => {
              if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) chat.close();
            });
          }
        } else {
          control.type = 'button';
          control.addEventListener('click', () => {
            mensaje(item.texto, [], true);
            item.accion();
            if (matchMedia('(pointer: fine)').matches) campo.focus({preventScroll:true});
          });
        }
        grupo.append(control);
      }
      bloque.append(grupo);
    }
    log.append(bloque);
    if (log.children.length > 50) log.firstElementChild.remove();
    if (visitante) return;
    asesor.href = whatsapp(servicio ? 'Quisiera una cotización.' : 'Quisiera más información.');
    log.scrollTop = Math.min(log.scrollHeight, bloque.offsetTop - 12);
  }

  function elegir(curso = null, categoria = null, trabajo = '') {
    actual = curso;
    area = curso?.area || categoria;
    servicio = trabajo;
  }

  function tarifa(c) {
    const plazo = c.area === 'ingenieria' ? ' por los 2 meses' : ' al mes';
    const importe = valor => valor.replace(' ', '\u00a0');
    return preventa()
      ? importe(c.oferta) + plazo + ' en preventa (regular ' + importe(c.precio) + ')'
      : importe(c.precio) + plazo;
  }

  function precios() {
    elegir();
    const resumen = Object.keys(areas).map(k => areas[k] + ' · ' + tarifa(datosArea(k)[0]));
    const aviso = preventa() ? 'El ' + document.querySelector('.jl-preventa b').textContent + ' de descuento aplica a todos los cursos hasta el 30 de diciembre.' : 'Estas son las tarifas por categoría.';
    mensaje(aviso + '\n\n' + resumen.join('\n\n'), categorias());
  }

  function catalogo() {
    elegir();
    mensaje('Tenemos 12 cursos. ¿Qué grupo te interesa? También puedes decirme la edad de quien participará.', categorias());
  }

  function grupo(clave, lista = datosArea(clave), titulo = areas[clave]) {
    elegir(null, clave);
    const c = lista[0];
    const alcance = clave === 'ingenieria' ? ' para Latinoamérica' : ' en Arequipa y Juliaca';
    mensaje(titulo + ' · ' + c.modalidad + alcance + '\n' + c.duracion + '\n' + tarifa(c) + '.\n\nElige un curso para ver el proyecto y el temario.', opciones(lista));
  }

  function temario(c) {
    elegir(c);
    mensaje(c.nombre + '\n\n' + c.temas.map((t, i) => (i+1) + '. ' + t).join('\n'), [ficha(c), boton('Horarios', horarios)]);
  }

  function detalle(c) {
    elegir(c);
    const precio = tarifa(c) + (preventa() ? ' hasta el 30 de diciembre' : '');
    mensaje(c.nombre + '\n' + c.proyecto + '\n\n' + c.modalidad + ' · ' + c.publico + '\n' + c.duracion + '\n' + precio + '.',
      [boton('Temario', () => temario(c)), boton('Horarios', horarios), ficha(c)]);
  }

  function horarios() {
    const virtual = area === 'ingenieria';
    const nombre = actual ? ' de ' + actual.nombre : '';
    const fecha = inicio() ? 'Los cursos empiezan el 5 de enero de 2027. ' : '';
    const donde = virtual ? 'Indica tu ciudad y país para saber la hora local.'
      : ciudad ? 'Te pondré en contacto con el equipo de ' + ciudad + '.' : 'Elige tu sede para consultar.';
    const consulta = '¿Qué horarios y vacantes tienen disponibles?';
    const acciones = virtual || ciudad ? [enlace('Consultar por WhatsApp', whatsapp(consulta))]
      : Object.keys(lugares).map(lugar => enlace('WhatsApp · ' + lugar, whatsapp('¿Qué horarios y vacantes hay en ' + lugar + '?')));
    if (!area) acciones.push(boton('Ingeniería virtual', () => { elegir(null, 'ingenieria'); horarios(); }));
    mensaje(fecha + 'Confirmamos horarios y vacantes' + nombre + ' por WhatsApp. ' + donde, acciones);
  }

  function sedes(lugar) {
    ciudad = lugar;
    const lista = lugar ? [lugar] : Object.keys(lugares);
    const texto = lista.map(s => s + '\n' + lugares[s]).join('\n\n');
    mensaje(texto, lista.map(s => enlace('Mapa de ' + s, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(lugares[s] + ', Perú'))));
  }

  function contacto() {
    mensaje('Escríbenos por WhatsApp o llámanos al +51 936 981 010 o al +51 951 890 330.',
      [enlace('936 981 010', whatsapp('Quisiera hablar con un asesor.')),
       enlace('951 890 330', whatsapp('Quisiera hablar con un asesor.', '51951890330'))]);
  }

  function fabricar(tipo = '') {
    elegir(null, null, tipo);
    if (!tipo) {
      const servicios = ['Impresión 3D', 'Grabado y corte láser', 'Fresado CNC', 'Filamentos'];
      mensaje('Fabricamos a pedido en Arequipa y Juliaca. ¿Qué necesitas?', servicios.map(t => boton(t, () => fabricar(t))));
    } else if (tipo === 'Filamentos') {
      mensaje('Vendemos bobinas de 1 kg y 1,75 mm de diámetro.\n\nINKAFIL PLA+ · S/ 65\nPedro Paulet PLA · S/ 75\n\nConsulta los colores disponibles por WhatsApp.',
        [enlace('Comparar filamentos', 'fabricacion.html#filamentos'), enlace('Consultar colores', whatsapp('¿Qué colores tienen disponibles?'))]);
    } else {
      mensaje(tipo + '\nPara cotizar, indica las medidas, el material, la cantidad y tu ciudad. Puedes compartir una foto o un archivo directamente con el equipo por WhatsApp.',
        [enlace('Preparar cotización', 'fabricacion.html#cotizar'), enlace('Cotizar por WhatsApp', whatsapp('Quisiera cotizar un trabajo.'))]);
    }
  }

  function alumnos() {
    elegir();
    mensaje('Entra al aula con tu usuario y contraseña. Si perdiste el acceso, pide ayuda al equipo. No compartas tu contraseña en el chat.',
      [enlace('Entrar al aula', 'https://jisklab.com/alumnos/'), enlace('Pedir ayuda', whatsapp('Necesito ayuda para entrar al aula.'))]);
  }

  function mostrarKits(modelos = kitsJisklab, preguntaDescuento = false) {
    elegir();
    const lista = modelos.map(kit => kit.nombre + ' · ' + kit.precio);
    const consulta = modelos.length === 1 ? 'el ' + modelos[0].nombre : 'los kits de robótica';
    mensaje(lista.join('\n') + (preguntaDescuento && preventa() ? '\n\nEl descuento de preventa es exclusivo para cursos.' : ''),
      [enlace('Ver kits de robótica', 'index.html#kits'),
       enlace('Consultar por WhatsApp', whatsapp('Quisiera consultar la disponibilidad de ' + consulta + '.'))]);
  }

  function bienvenida() {
    const atajos = [boton('Explorar cursos', catalogo), boton('Precios', precios), boton('Kits de robótica', () => mostrarKits()), boton('Sedes', () => sedes()), boton('Horarios', horarios), boton('Fabricación', () => fabricar())];
    if (actual) {
      const curso = actual;
      mensaje('¡Hola! ¿Qué quieres saber sobre ' + curso.nombre + '?', [boton('Precio y duración', () => detalle(curso)), boton('Temario', () => temario(curso)), boton('Horarios', () => { elegir(curso); horarios(); }), boton('Otros cursos', catalogo)]);
    } else {
      if (pagina === 'alumnos') atajos.unshift(boton('Acceso al aula', alumnos));
      if (pagina === 'fabricacion') atajos.unshift(boton('Cotizar una pieza', () => fabricar()));
      mensaje('¡Hola! Soy el asistente de JISKLAB. Puedo ayudarte a elegir un curso, encontrar tu sede o cotizar un proyecto.\n\n¿Qué te gustaría consultar?', atajos);
    }
  }

  // Los nombres completos se buscan primero. Las consultas ambiguas ofrecen opciones.
  function buscar(t, infantil, profesional) {
    const exacto = cursos.find(c => t.includes(normalizar(c.nombre)));
    if (exacto) return [exacto];
    const ids = (...claves) => cursos.filter(c => claves.includes(c.id));
    if (/robot|arduino|zumo|otto/.test(t)) {
      if (/intermedi|avanzad|competencia/.test(t)) return ids('robotica-para-ninos');
      if (/basic|inicio|cero|primer|principiante/.test(t)) return ids('robotica');
      return ids('robotica', 'robotica-para-ninos');
    }
    if (/tuberia|isometrico/.test(t)) return ids('autocad-3d-tuberias');
    if (/autocad|auto cad|\bcad\b/.test(t)) return /basic|inicial|cero/.test(t) ? ids('autocad-3d-basico') : ids('autocad-3d-basico', 'autocad-3d-tuberias');
    if (/inventor|estructuras?/.test(t)) return ids('inventor-3d');
    if (/dron/.test(t)) {
      if (/intermed|general|adulto/.test(t)) return ids('drones');
      if (infantil || /basic/.test(t)) return ids('dron-para-ninos');
      return ids('dron-para-ninos', 'drones');
    }
    const ra = /aumentada|\bra\b|\bar\b/.test(t);
    const rv = /realidad virtual|\brv\b|\bvr\b/.test(t);
    if (/animacion/.test(t) || (infantil && (ra || rv))) return ids('realidad-virtual-para-ninos');
    if (rv && profesional) return ids('realidad-virtual-ingenieria');
    if (ra) return ids('realidad-aumentada');
    if (rv) return ids('realidad-virtual');
    if (/blender/.test(t)) return ids('realidad-aumentada', 'realidad-virtual');
    if (/impresion|imprimir|impresoras?|modelado|diseno 3d|\b3d\b/.test(t)) return ids('impresion-3d');
    return [];
  }

  function responder(texto) {
    const t = normalizar(texto);
    const edad = Number(t.match(/\b(\d{1,2})\s*(?:anos?|anitos?)\b/)?.[1] || t.match(/^(\d{1,2})$/)?.[1]);
    const infantil = edad < 14 || /nin[oa]|hij[oa]|peque|infantil|escolar/.test(t);
    const profesional = /ingenier|latinoamer|latam/.test(t);
    const lugar = /arequipa|\baqp\b/.test(t) ? 'Arequipa' : /juliaca|puno/.test(t) ? 'Juliaca' : '';
    const turnos = /horario|turno|vacante|cupos?|fecha|empiez|comienz|inicia|inscri|matric|registrar|reserva|apuntar|disponib|que dias/.test(t);
    const importe = /cuesta|cuestan|cuanto vale|cuanto es|precio|cost[oa]|pago|descuento|oferta|tarifa|mensual|promo|preventa|inversion|duracion|cuanto dura|sesiones|cuantas horas|modalidad/.test(t);
    const tramite = /cotiz|fabricar|fabricacion|encargo|presupuesto|repuesto|maqueta|prototipo|piezas?|servicio|quiero imprimir|necesito imprimir/.test(t);
    if (lugar) ciudad = lugar;
    if (/aula|alumn[oa]s?|contrasena|clave|login|iniciar sesion|portal|mi cuenta/.test(t)) return alumnos();
    if (/direccion|ubicacion|ubicad|donde estan|locales|donde queda|mapa|como lleg|visitar|^sedes?$/.test(t)) return sedes(lugar);
    const modelos = kitsJisklab.filter(kit => {
      const nombre = normalizar(kit.nombre).replace(/^robot /, '');
      return t.includes(nombre) || (nombre === 'minizumo' && /\bmini\s*(zumo|sumo)\b/.test(t))
        || (nombre === 'seguidor de linea' && /\bseguidor(?: de)? lineas?\b/.test(t));
    });
    if (/\bkits?\b/.test(t) || (modelos.length && !/\b(curso|taller|clases)\b/.test(t))) {
      return mostrarKits(modelos.length ? modelos : kitsJisklab, /descuento|oferta|promo|preventa/.test(t));
    }
    if (/filament|bobina|inkafil|paulet|\bpla\b/.test(t)) return fabricar('Filamentos');
    if (/laser|grabad/.test(t)) return fabricar('Grabado y corte láser');
    if (/fresad|\bcnc\b/.test(t)) return fabricar('Fresado CNC');
    if (tramite && !/curso|taller|aprend/.test(t)) return fabricar(/3d|impresion|imprimir/.test(t) ? 'Impresión 3D' : servicio);
    if (/contact|telefono|celular|llamar|asesor|persona real|humano|numero|whats?app|wsp/.test(t) && !turnos) return contacto();

    const lista = buscar(t, infantil, profesional);
    const tipo = profesional ? 'ingenieria' : /general|semipresencial|adulto/.test(t) ? 'generales'
      : infantil || /\bpresencial(es)?\b/.test(t) ? 'ninos' : /\b(virtual(es)?|online|remoto|en linea)\b/.test(t) ? 'ingenieria' : null;
    if (edad < 7 && edad >= 0) {
      elegir();
      return mensaje('Los cursos para niños empiezan a los 7 años. Puedes consultar con el equipo si hay alguna alternativa para esa edad.', [boton('Contactar', contacto)]);
    }
    if (turnos) {
      if (lista.length) elegir(lista.length === 1 ? lista[0] : null, lista[0].area);
      else if (tipo || servicio) elegir(null, tipo);
      return horarios();
    }
    if (lista.length) {
      const aptos = lista.filter(c => c.area !== 'ninos' || !edad || edad <= Number(c.publico.match(/a (\d+)/)[1]));
      if (!aptos.length) return mensaje('Ese curso infantil tiene un rango de edad distinto. Consulta con el equipo qué opción se adapta mejor.', [boton('Ver edades', () => grupo('ninos')), boton('Contactar', contacto)]);
      if (aptos.length === 1) return /temario|contenido|aprender|temas/.test(t) ? temario(aptos[0]) : detalle(aptos[0]);
      if (aptos.every(c => c.area === aptos[0].area)) return grupo(aptos[0].area, aptos);
      elegir();
      return mensaje('Tenemos dos niveles. Elige uno para ver su precio y duración.', opciones(aptos));
    }
    if (edad === 13) return detalle(cursos.find(c => c.id === 'robotica'));
    if (tipo) return grupo(tipo);
    if (edad >= 14) return mensaje('Los talleres infantiles llegan hasta los 13 años. Para otras edades, consulta los requisitos de los cursos generales o de ingeniería con el equipo.', categorias().slice(1));
    if (/temario|contenido|que aprendo|temas|proyecto/.test(t) && actual) return temario(actual);
    if (importe) {
      if (/todos|todas|catalogo/.test(t)) return precios();
      if (actual) return detalle(actual);
      if (area) return grupo(area);
      if (servicio) return fabricar(servicio);
      return precios();
    }
    if (/cursos?|taller|catalogo|program|estudiar|aprender|clases|opciones|recomien/.test(t)) return catalogo();
    if (lugar || /sede|donde|local/.test(t)) return sedes(lugar);
    if (/gracias|perfecto|genial|listo/.test(t)) return mensaje('¡Con gusto! Si necesitas algo más, aquí estoy.', [boton('Ver cursos', catalogo)]);
    if (/^hola|^buen|^ayuda|^menu|^inicio/.test(t)) { elegir(); return bienvenida(); }
    mensaje('No tengo ese dato. Prueba con el nombre de un curso, una edad o una sede. También puedes hablar con el equipo por WhatsApp.',
      [boton('Cursos', catalogo), boton('Precios', precios), boton('Contacto', contacto)]);
  }

  function reiniciar() {
    log.replaceChildren();
    campo.value = '';
    ciudad = '';
    elegir(cursos.find(c => c.id === pagina));
    bienvenida();
  }

  chat.querySelector('form').addEventListener('submit', evento => {
    evento.preventDefault();
    const texto = campo.value.trim();
    campo.value = '';
    if (!texto) return;
    mensaje(texto, [], true);
    responder(texto);
    campo.focus({preventScroll:true});
  });
  chat.querySelector('.jl-chat__reiniciar').addEventListener('click', reiniciar);
  abrir.addEventListener('click', () => {
    chat.showModal();
    if (!log.childElementCount) reiniciar();
    if (matchMedia('(pointer: fine)').matches) campo.focus({preventScroll:true});
    else chat.querySelector('.jl-chat__cerrar').focus({preventScroll:true});
  });
  chat.querySelector('.jl-chat__cerrar').addEventListener('click', () => chat.close());
  chat.addEventListener('close', () => abrir.focus({preventScroll:true}));
  chat.addEventListener('click', evento => {
    if (evento.target !== chat) return;
    const r = chat.getBoundingClientRect();
    if (evento.clientX < r.left || evento.clientX > r.right || evento.clientY < r.top || evento.clientY > r.bottom) chat.close();
  });
  document.addEventListener('preventa-cambio', () => {
    if (!log.childElementCount) return;
    reiniciar();
    if (!preventa()) mensaje('La preventa terminó. Consulta las tarifas vigentes.', [boton('Ver precios', precios)]);
  });

  // Deja libres los controles de los carruseles y los enlaces al pie al desplazarse.
  const accesoWhatsApp = document.querySelector('.wa-float');
  const zonas = [...document.querySelectorAll(
    '.jl-visor__controles button, .jl-catalogo__controles, .jl-curso__acciones, .jl-curso__datos > div:last-child,' +
    '.jl-pie__base nav, .fab-form button, .jl-comparar summary, .jl-catalogo__opciones, .jl-aviso a,' +
    '.jl-kit__compra, .jl-lab details, .jl-lab__enlaces a, .jl-robot__puntos button, .jl-nosotros__enlaces a'
  )];
  function colocar() {
    if (chat.open) return;
    const caja = abrir.getBoundingClientRect();
    const y = innerHeight - parseFloat(getComputedStyle(abrir).bottom);
    const alto = accesoWhatsApp ? caja.bottom - accesoWhatsApp.getBoundingClientRect().top : caja.height;
    const rects = zonas.map(el => el.getBoundingClientRect()).filter(r => r.right > caja.left - 6 && r.left < caja.right + 6);
    let limite = y;
    for (const r of rects.sort((a,b) => b.top - a.top)) {
      if (r.top < limite + 6 && r.bottom > limite - alto - 6) limite = r.top - 10;
    }
    const espacio = Math.max(0, y - alto - 90);
    const mover = Math.min(0, Math.max(limite - y, -espacio, -240));
    abrir.style.transform = 'translateY(' + mover + 'px)';
    if (accesoWhatsApp) accesoWhatsApp.style.transform = abrir.style.transform;
  }
  let pendiente = false;
  function programar() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; colocar(); });
  }
  document.addEventListener('scroll', programar, { passive: true, capture: true });
  window.addEventListener('resize', programar);
  window.addEventListener('pageshow', programar);
  chat.addEventListener('close', programar);
  if (window.ResizeObserver) new ResizeObserver(programar).observe(document.body);
  colocar();
})();
