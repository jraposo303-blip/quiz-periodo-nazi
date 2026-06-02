const { getStore } = require("@netlify/blobs");

// ─── DATOS DE EVENTOS ────────────────────────────────────────────────────────

const EVENTOS = [
  {
    id: 1,
    fecha: "Febrero 1920",
    nombre: "Fundación del NSDAP y los 25 puntos programáticos",
    opciones: {
      A: "El DAP fue rebautizado como NSDAP y presentó públicamente sus 25 puntos programáticos en Múnich",
      B: "Hitler fue elegido presidente del DAP por votación interna, desplazando a Anton Drexler",
      C: "El NSDAP obtuvo sus primeras bancas en el Reichstag en las elecciones de febrero de 1920",
      D: "El partido adoptó la esvástica como símbolo oficial y publicó el Völkischer Beobachter"
    },
    correcta: "A",
    bullets: [
      "El Partido Obrero Alemán (DAP), fundado en 1919, se transformó en el NSDAP el 24 de febrero de 1920.",
      "Los 25 puntos combinaban demandas nacionalistas, antisemitas y anticapitalistas para atraer a obreros descontentos.",
      "Hitler no era aún el líder: Anton Drexler era presidente; Hitler encabezaba la propaganda y la oratoria.",
      "El programa mezclaba socialismo de Estado con ultranacionalismo, estrategia deliberada de captación de masas."
    ]
  },
  {
    id: 2,
    fecha: "Noviembre 1923",
    nombre: "Golpe fallido de Múnich y encarcelamiento de Hitler",
    opciones: {
      A: "Hitler intentó dar un golpe de Estado en Múnich (Putsch de la Cervecería), que fracasó en pocas horas",
      B: "Hitler fue expulsado del NSDAP por liderar facciones radicales no autorizadas en Baviera",
      C: "El gobierno bávaro declaró estado de excepción y disolvió el NSDAP por actividades sediciosas",
      D: "Hitler y Ludendorff marcharon con éxito sobre Berlín siguiendo el modelo de la Marcha sobre Roma"
    },
    correcta: "A",
    bullets: [
      "Inspirado en la Marcha sobre Roma de Mussolini (1922), Hitler intentó tomar el poder desde Baviera.",
      "El putsch fracasó cuando la policía bávara disparó contra la columna nazi; murieron 16 nazis y 4 policías.",
      "Hitler fue condenado a 5 años de prisión, pero cumplió solo 9 meses en la fortaleza de Landsberg.",
      "Durante su encarcelamiento dictó el Mein Kampf, que se convirtió en el texto fundacional del nazismo."
    ]
  },
  {
    id: 3,
    fecha: "30 de enero de 1933",
    nombre: "Hindenburg nombra a Hitler canciller del Reich",
    opciones: {
      A: "El NSDAP ganó la mayoría absoluta en el Reichstag y reclamó el gobierno por derecho parlamentario",
      B: "El presidente Paul von Hindenburg nombró a Adolf Hitler canciller del Reich alemán",
      C: "El parlamento alemán votó por mayoría simple designar a Hitler como canciller de coalición",
      D: "El presidente Hindenburg murió y Hitler asumió automáticamente como jefe del Estado alemán"
    },
    correcta: "B",
    bullets: [
      "Hitler accedió al poder legalmente: fue nombrado canciller dentro del sistema parlamentario de Weimar.",
      "El NSDAP nunca ganó la mayoría absoluta; su techo electoral fue el 37 % en julio de 1932.",
      "Von Papen y los conservadores creyeron poder «controlar» a Hitler desde adentro del gobierno.",
      "El gabinete inicial tenía solo 3 nazis de 12 ministros; los conservadores subestimaron el peligro."
    ]
  },
  {
    id: 4,
    fecha: "Febrero–marzo 1933",
    nombre: "Incendio del Reichstag y Ley Habilitante",
    opciones: {
      A: "Hitler convocó un referéndum que le otorgó poderes extraordinarios con el 89 % de los votos",
      B: "El Reichstag votó disolver el parlamento y convocar una asamblea constituyente nazi",
      C: "El incendio del Reichstag fue usado para suspender derechos civiles; semanas después se aprobó la Ley Habilitante",
      D: "El gobierno prusiano fue depuesto por decreto y puesto bajo control nazi directo"
    },
    correcta: "C",
    bullets: [
      "El incendio del Reichstag (27 feb. 1933) fue atribuido al comunista neerlandés Marinus van der Lubbe.",
      "El Decreto del Incendio suspendió los derechos civiles fundamentales de la Constitución de Weimar.",
      "La Ley Habilitante (23 mar. 1933) transfirió el poder legislativo al gabinete por 4 años, vaciando el parlamento.",
      "Solo el SPD votó en contra; el KPD ya había sido proscrito. Fue el fin constitucional de la República de Weimar."
    ]
  },
  {
    id: 5,
    fecha: "Junio 1934",
    nombre: "Noche de los cuchillos largos: purga de Röhm y la SA",
    opciones: {
      A: "La SA protagonizó una insurrección armada que Hitler sofocó personalmente en Berlín",
      B: "Hindenburg ordenó la disolución de la SA por presión del ejército regular (Wehrmacht)",
      C: "Un tribunal especial nazi juzgó y ejecutó a los líderes de la SA por traición al Reich",
      D: "Hitler ordenó el asesinato de Ernst Röhm y la cúpula de la SA, eliminando una competencia interna"
    },
    correcta: "D",
    bullets: [
      "La SA (Sturmabteilung) tenía 3 millones de hombres; su líder Röhm pedía una «segunda revolución» socialista.",
      "La Wehrmacht exigió la eliminación de la SA como condición para apoyar a Hitler como sucesor de Hindenburg.",
      "Junto a Röhm fueron asesinados el excanciller Schleicher y Gregor Strasser, entre otros opositores.",
      "El evento consolidó el poder de las SS sobre la SA y selló la alianza definitiva entre Hitler y el ejército."
    ]
  },
  {
    id: 6,
    fecha: "Septiembre 1935",
    nombre: "Leyes de Núremberg: legislación racial antisemita",
    opciones: {
      A: "El Reichstag aprobó las Leyes de Núremberg, que definieron legalmente quién era judío y les privaron de la ciudadanía",
      B: "El gobierno nazi publicó el primer censo racial obligatorio para identificar a la población judía",
      C: "Se aprobó la Ley de Protección de la Sangre, que prohibía matrimonios mixtos, pero sin modificar la ciudadanía",
      D: "Hitler proclamó la doctrina de la «pureza racial» como ley constitucional ante el congreso del NSDAP"
    },
    correcta: "A",
    bullets: [
      "Las Leyes de Núremberg constaban de dos partes: la Ley de Ciudadanía del Reich y la Ley de Protección de la Sangre.",
      "Definían al «judío» por criterios de ascendencia (abuelos), independientemente de la religión o identidad personal.",
      "Los judíos perdieron la ciudadanía alemana y quedaron reducidos a «súbditos del Estado».",
      "Dieron «fundamento legal» a la discriminación y fueron el antecedente directo de la persecución sistemática."
    ]
  },
  {
    id: 7,
    fecha: "9–10 de noviembre de 1938",
    nombre: "Noche de los cristales rotos",
    opciones: {
      A: "El gobierno nazi decretó la expropiación total de los bienes judíos y su transferencia al Estado",
      B: "Las SA y civiles nazis destruyeron sinagogas y negocios judíos; casi 100 judíos fueron asesinados y 30.000 deportados",
      C: "La Gestapo realizó una redada masiva deteniendo a los principales líderes de la comunidad judía",
      D: "El Reichstag aprobó la prohibición definitiva de actividad económica por parte de ciudadanos judíos"
    },
    correcta: "B",
    bullets: [
      "El pretexto fue el asesinato del diplomático alemán Ernst vom Rath por el joven polaco Herschel Grynszpan en París.",
      "El nombre proviene de los vidrios de escaparates y sinagogas rotos que cubrieron las calles de Alemania.",
      "Fue la primera pogrom estatal a gran escala: marcó el paso de la discriminación legal a la violencia física organizada.",
      "A los judíos se les cobró una «multa de expiación» de 1.000 millones de marcos por los daños causados por los propios nazis."
    ]
  },
  {
    id: 8,
    fecha: "Septiembre 1939",
    nombre: "Invasión de Polonia: inicio de la Segunda Guerra Mundial",
    opciones: {
      A: "La URSS y Alemania invadieron simultáneamente Polonia; las potencias occidentales no reaccionaron militarmente",
      B: "Polonia fue invadida tras rechazar el ultimátum sobre Danzig; la Sociedad de Naciones intervino",
      C: "Alemania invadió Polonia el 1 de septiembre, provocando las declaraciones de guerra de Francia y el Reino Unido",
      D: "Hitler anexionó el territorio polaco de Danzig mediante referéndum, desencadenando la respuesta aliada"
    },
    correcta: "C",
    bullets: [
      "La invasión comenzó el 1 de septiembre de 1939 con el pretexto de un ataque polaco fabricado en Gleiwitz.",
      "El 17 de septiembre la URSS invadió Polonia por el este, conforme al Pacto Molotov-Ribbentrop secreto.",
      "Francia y el Reino Unido declararon la guerra a Alemania el 3 de septiembre, pero no lanzaron ofensiva real.",
      "Polonia fue dividida; el territorio alemán se convirtió en el Generalgouvernement, laboratorio de políticas de exterminio."
    ]
  },
  {
    id: 9,
    fecha: "Junio 1941",
    nombre: "Invasión de la URSS e inicio del exterminio masivo",
    opciones: {
      A: "Alemania lanzó la Operación Barbarroja y desplegó los Einsatzgruppen para asesinar sistemáticamente a judíos soviéticos",
      B: "Hitler declaró la guerra total a la URSS en respuesta a provocaciones soviéticas en la frontera finlandesa",
      C: "Las SS comenzaron la deportación masiva de judíos europeos a campos en territorio soviético ocupado",
      D: "La invasión de la URSS fue acompañada de la firma del Pacto Tripartito entre Alemania, Italia y Japón"
    },
    correcta: "A",
    bullets: [
      "La Operación Barbarroja (22 jun. 1941) movilizó a 3 millones de soldados alemanes en el frente más extenso de la historia.",
      "Los Einsatzgruppen eran unidades móviles de exterminio que fusilaron a más de 1,5 millones de judíos soviéticos.",
      "Babi Yar (sep. 1941): 33.771 judíos de Kiev fueron asesinados en dos días, el mayor fusilamiento masivo de la guerra.",
      "La invasión marcó la radicalización del Holocausto: del ghetto y la deportación al asesinato en masa sistemático."
    ]
  },
  {
    id: 10,
    fecha: "20 de enero de 1942",
    nombre: "Conferencia de Wannsee: coordinación de la Solución Final",
    opciones: {
      A: "Hitler firmó la orden escrita que autorizaba formalmente el exterminio de los judíos europeos",
      B: "Himmler presentó el plan de construcción de los seis campos de exterminio en Polonia",
      C: "La conferencia aprobó la deportación de todos los judíos europeos al territorio soviético ocupado",
      D: "Altos funcionarios nazis coordinaron en Wannsee la implementación burocrática de la Solución Final"
    },
    correcta: "D",
    bullets: [
      "Presidida por Reinhard Heydrich, reunió a 15 altos funcionarios del aparato nazi durante apenas 90 minutos.",
      "No decidió exterminar a los judíos —eso ya estaba en marcha— sino cómo coordinar burocráticamente el proceso.",
      "El acta de la conferencia (el «Protokoll») sobrevivió por error; es un documento clave del proceso de Núremberg.",
      "Los asistentes discutieron cifras por país: 11 millones de judíos europeos fueron identificados como objetivo."
    ]
  },
  {
    id: 11,
    fecha: "Mayo 1945",
    nombre: "Rendición incondicional alemana y el debellatio",
    opciones: {
      A: "Hitler murió en combate durante la Batalla de Berlín; el almirante Dönitz firmó una rendición provisional",
      B: "Alemania firmó la rendición incondicional ante los Aliados el 8 de mayo de 1945, poniendo fin a la guerra en Europa",
      C: "El gobierno de Dönitz negoció una rendición separada con las potencias occidentales, excluyendo a la URSS",
      D: "El Reichstag en sesión de emergencia votó la disolución del Tercer Reich y la entrega del poder a los Aliados"
    },
    correcta: "B",
    bullets: [
      "Hitler se suicidó el 30 de abril de 1945 en el búnker de la Cancillería; Eva Braun murió junto a él.",
      "La rendición fue firmada en Reims el 7 de mayo y ratificada en Berlín el 8 de mayo (Día de la Victoria en Europa).",
      "El debellatio implicó que Alemania no solo fue derrotada sino que dejó de existir como Estado soberano.",
      "Los Aliados asumieron la autoridad suprema sobre Alemania; no había gobierno alemán con quien negociar."
    ]
  },
  {
    id: 12,
    fecha: "1945–1946",
    nombre: "Juicios de Núremberg: creación del TMI",
    opciones: {
      A: "Los Aliados ejecutaron sumariamente a los principales líderes nazis capturados sin juicio formal",
      B: "Un tribunal alemán creado por los Aliados juzgó a los nazis bajo el derecho penal alemán vigente",
      C: "El Tribunal Militar Internacional juzgó en Núremberg a 24 dirigentes nazis por crímenes de guerra y contra la humanidad",
      D: "La ONU estableció un tribunal permanente en La Haya para juzgar los crímenes de guerra del Eje"
    },
    correcta: "C",
    bullets: [
      "El TMI (Tribunal Militar Internacional) fue creado por el Acuerdo de Londres (agosto 1945) entre EE. UU., URSS, Reino Unido y Francia.",
      "Se establecieron cuatro cargos: crímenes contra la paz, crímenes de guerra, crímenes contra la humanidad y conspiración.",
      "Doce acusados fueron condenados a muerte; Hermann Göring se suicidó la noche antes de su ejecución.",
      "Los juicios establecieron el principio de responsabilidad individual por crímenes internacionales, base del derecho humanitario moderno."
    ]
  },
  {
    id: 13,
    fecha: "1949",
    nombre: "Fin del debellatio: creación de la RFA y la RDA",
    opciones: {
      A: "El fin del debellatio se formalizó con la creación de la República Federal Alemana (occidental) y la República Democrática Alemana (soviética)",
      B: "Los Aliados firmaron un tratado de paz formal con Alemania y devolvieron la soberanía plena al gobierno alemán",
      C: "Alemania fue dividida en cuatro partes permanentes, cada una soberana bajo su potencia ocupante",
      D: "El Plan Marshall fue condicionado a la reunificación de las zonas de ocupación occidentales bajo un gobierno provisional"
    },
    correcta: "A",
    bullets: [
      "La RFA (República Federal Alemana) fue fundada el 23 de mayo de 1949 sobre las zonas de ocupación occidental.",
      "La RDA (República Democrática Alemana) fue fundada el 7 de octubre de 1949 en la zona soviética.",
      "El debellatio fue el estado de facto entre 1945 y 1949: Alemania existía sin soberanía propia.",
      "La división reflejó la Guerra Fría naciente: dos Alemanias con sistemas opuestos coexistirían hasta la reunificación de 1990."
    ]
  }
];

// ─── HEADERS ────────────────────────────────────────────────────────────────

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function ok(data) {
  return { statusCode: 200, headers: HEADERS, body: JSON.stringify(data) };
}

function err(msg, code = 400) {
  return { statusCode: code, headers: HEADERS, body: JSON.stringify({ ok: false, error: msg }) };
}

// ─── HANDLER ────────────────────────────────────────────────────────────────

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: HEADERS, body: "" };
  }

  const action = (event.queryStringParameters || {}).action;
  const store = getStore("quiz");

  try {
    // ── GET ──────────────────────────────────────────────────────────────────

    if (event.httpMethod === "GET") {
      if (action === "getEventos") {
        return ok(EVENTOS);
      }

      if (action === "getEstado") {
        const cfg = await store.get("config", { type: "json" })
          ?? { evento_activo: 0, estado: "esperando" };

        let votos = { A: [], B: [], C: [], D: [] };

        if (cfg.evento_activo > 0) {
          const saved = await store.get(`votes_${cfg.evento_activo}`, { type: "json" });
          if (saved) votos = saved;
        }

        const total = Object.values(votos).reduce((s, a) => s + a.length, 0);
        return ok({ evento_activo: cfg.evento_activo, estado: cfg.estado, votos, total_alumnos: total });
      }

      return err("Acción desconocida");
    }

    // ── POST ─────────────────────────────────────────────────────────────────

    if (event.httpMethod === "POST") {
      const body = JSON.parse(event.body || "{}");

      if (action === "votar") {
        const { nombre, evento, opcion } = body;
        if (!nombre || !evento || !opcion) return err("Datos incompletos");

        const ev = EVENTOS.find(e => e.id === Number(evento));
        if (!ev) return err("Evento inválido");
        if (!(opcion in ev.opciones)) return err("Opción inválida");

        const votosKey = `votes_${evento}`;
        const votos = await store.get(votosKey, { type: "json" })
          ?? { A: [], B: [], C: [], D: [] };

        // Prevenir doble voto
        const yaVoto = Object.values(votos).some(arr => arr.includes(nombre));
        if (yaVoto) return ok({ ok: false, error: "Ya votaste en este evento" });

        votos[opcion].push(nombre);
        await store.setJSON(votosKey, votos);

        const es_correcta = opcion === ev.correcta;
        return ok({ ok: true, es_correcta, correcta: ev.correcta });
      }

      if (action === "setEvento") {
        const { evento } = body;
        if (!evento) return err("Evento requerido");
        await store.setJSON("config", {
          evento_activo: Number(evento),
          estado: "esperando",
          timestamp: new Date().toISOString()
        });
        return ok({ ok: true });
      }

      if (action === "revelar") {
        const cfg = await store.get("config", { type: "json" })
          ?? { evento_activo: 0, estado: "esperando" };
        await store.setJSON("config", { ...cfg, estado: "revelado", timestamp: new Date().toISOString() });
        return ok({ ok: true });
      }

      if (action === "resetEvento") {
        const cfg = await store.get("config", { type: "json" })
          ?? { evento_activo: 0, estado: "esperando" };
        await store.setJSON("config", { ...cfg, estado: "esperando", timestamp: new Date().toISOString() });
        return ok({ ok: true });
      }

      return err("Acción desconocida");
    }

    return err("Método no permitido", 405);

  } catch (e) {
    console.error("API error:", e);
    return { statusCode: 500, headers: HEADERS, body: JSON.stringify({ error: e.message }) };
  }
};
