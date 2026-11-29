// faq-chat.js - Chatbot FAQ SHACKO (Español, sin API)
// Versión 2026-11-29.4
(function () {
  console.info("faq-chat.js 2026-11-29.4");
  const SECTION_CONFIG = {
    groups: {
      photography: { label: "fotografía",              patterns: ["fotografia","fotos","foto","imagen","imagenes"] },
      audio:       { label: "audio",                   patterns: ["audio","audios"] },
      video:       { label: "video",                   patterns: ["video","videos"] },
      document:    { label: "documentos",              patterns: ["documento","documentos"] },
      sticker:     { label: "stickers y vectores",     patterns: ["sticker","stickers","vector","vectores"] },
      card:        { label: "tarjetas de presentación", patterns: ["tarjeta","tarjetas"] },
      menu:        { label: "menús de comida",         patterns: ["menu","menus","menú"] },
      computer:    { label: "computadoras",
        patterns: ["computadora","computadoras","computador","computadores","ordenador","ordenadores","pc","pcs","laptop","laptops","portatil","portatiles","windows","formatear","formateo","teamviewer","soporte remoto","bloatware","diagnostico","equipo nuevo","configuracion de equipo nuevo"] },
      pod:         { label: "print on demand (POD)",   patterns: ["pod","print on demand","impresion bajo demanda"] },
      wallpaper:   { label: "fondos de pantalla",      patterns: ["fondo de pantalla","fondos de pantalla","wallpaper","fondo movil","fondos movil","modelo de movil","modelo de celular","fondo para tablet","fondo para pc"] },
      pricing:     { label: "precios y pagos",         patterns: ["precio","precios","costo","costos","tarifa","tarifas","pago","pagos","presupuesto"] },
      faq:         { label: "preguntas frecuentes",    patterns: ["faq","preguntas frecuentes"] }
    },
    pages: {
      photo_restoration: { label: "Restauración de Fotografías", group: "photography",
        url: "https://shacko-me.github.io/shacko-editor/restauracion-de-fotografias/",
        patterns: ["restauracion de foto","restauracion de imagen","restaurar foto","restaurar imagen","reparar foto","reparar imagen","arreglar foto","foto vieja","foto antigua","foto dañada","imagen vieja","imagen antigua","imagen dañada","recuperar foto","restauracion"] },
      photo_editing: { label: "Edición de Fotografías", group: "photography",
        url: "https://shacko-me.github.io/shacko-editor/edicion-de-fotografias/",
        patterns: ["edicion de foto","edicion de imagen","editar foto","editar imagen","edicion fotografica","retoque fotografico","retocar foto","carnet","foto de carnet","foto de carne","foto carnet","foto carne","foto para carnet","foto para carne","foto tipo carnet","foto tipo carne","foto de identificacion","foto para identificacion","foto identificacion","cambiar fondo de foto","quitar fondo de foto","cambiar el fondo de una foto","quitar el fondo de una foto","eliminar fondo de foto","correccion de color de foto","mejorar foto","mejorar una foto","retocar una foto"] },
      audio_editing: { label: "Edición de Audio", group: "audio",
        url: "https://shacko-me.github.io/shacko-editor/ediciones-de-audio/",
        patterns: ["editar audio","edicion de audio","ediciones de audio","editar podcast","separar vocal","separar instrumental","quitar ruido","eliminar ruido","cambiar formato de audio","optimizar audio"] },
      video_editing: { label: "Edición de Video", group: "video",
        url: "https://shacko-me.github.io/shacko-editor/videos-editados/",
        patterns: ["editar video","editar videos","edicion de video","videos editados","video para redes","video para tiktok","video para instagram","video para reels","compilacion de videos","compilar videos","overlay","twitch","obs","sincronizacion de audio y video","presentacion de diapositivas","video de viaje","camara lenta"] },
      document_editing: { label: "Edición de Documentos", group: "document",
        url: "https://shacko-me.github.io/shacko-editor/edicion-de-documentos/",
        patterns: ["editar documento","edicion de documento","documento pdf","documento word","corregir texto","correccion de texto","diploma","boletin","traducir documento","documento escaneado"] },
      logos_stickers: { label: "Logos y Stickers", group: "sticker",
        url: "https://shacko-me.github.io/shacko-editor/logos-stickers/",
        patterns: ["logo","logos","vector","vectores","vectorizar","vectorizacion","vectorizar imagen","convertir a vector","imagen a vector"] },
      whatsapp_stickers: { label: "Stickers para WhatsApp", group: "sticker",
        url: "https://shacko-me.github.io/shacko-editor/stickers-para-whatsapp/",
        patterns: ["sticker para whatsapp","stickers para whatsapp","sticker whatsapp","stickers whatsapp","pack de stickers"] },
      business_cards: { label: "Tarjetas de Presentación", group: "card",
        url: "https://shacko-me.github.io/shacko-editor/tarjetas-de-presentacion/",
        patterns: ["tarjeta de presentacion","tarjetas de presentacion","tarjeta digital","tarjetas digitales","actualizar tarjeta","formato de tarjeta"] },
      food_menus: { label: "Menús de Comida", group: "menu",
        url: "https://shacko-me.github.io/shacko-editor/menus-de-comida/",
        patterns: ["menu de comida","menus de comida","menu restaurante","diseno de menu","diseno de menus","estilo de menu","tema de menu","plantilla de menu"] },
      computer_services: { label: "Servicio de Computadoras", group: "computer",
        url: "https://shacko-me.github.io/shacko-editor/servicio-de-computadoras/",
        patterns: ["servicio de computadora","servicio de computadoras","servicio de pc","servicios de pc","reparar computadora","reparar pc","reparar laptop","arreglar pc","arreglar computadora","reparacion de pc","reparacion de computadora","mantenimiento pc","mantenimiento de pc","optimizacion pc","optimizar pc","servicio tecnico pc","servicio tecnico","instalacion de programa","instalacion de programas","instalar programa","instalar programas","instalacion de software","instalar software","instalacion de aplicaciones","instalar aplicaciones","formatear pc","formateo de pc","formatear computadora","formateo de computadora","reinstalar windows","instalar windows","instalacion de windows","pc lenta","computadora lenta","laptop lenta","virus","antivirus","eliminar virus","quitar virus","malware","spyware","configuracion de pc","configurar pc","drivers","actualizar drivers","soporte remoto","bloatware","equipo nuevo"] },
      pod: { label: "Print on Demand (POD)", group: "pod",
        url: "https://shacko-me.github.io/shacko-editor/print-on-demand-pod/",
        patterns: ["print on demand","impresion bajo demanda","disenos para pod","diseno para pod","archivos para pod","preparar archivos para imprimir"] },
      mobile_wallpapers: { label: "Fondos de Pantalla Móvil", group: "wallpaper",
        url: "https://shacko-me.github.io/shacko-editor/fondos-de-pantalla-movil/",
        patterns: ["fondo de pantalla movil","fondos de pantalla movil","wallpaper movil","fondo para movil","fondos para movil","modelo de movil","modelo de celular","fondo para tablet","fondo para pc"] },
      pricing: { label: "Precios y Pagos", group: "pricing",
        url: "https://shacko-me.github.io/shacko-editor/precios-pagos/",
        patterns: ["lista de precios","tabla de precios","seccion de precios","precios y pagos","metodos de pago"] },
      faq: { label: "Preguntas Frecuentes", group: "faq",
        url: "https://shacko-me.github.io/shacko-editor/preguntas-frecuentes/",
        patterns: ["preguntas frecuentes","seccion de preguntas","seccion faq"] }
    }
  };

  const NAV_VERBS = ["llevame","llevar","ir a","ir hacia","ve a","abre","abrir","muestrame","mostrar","seccion","pagina","quiero ver","donde esta","donde encuentro","donde puedo ver","accede","acceder","link","enlace","navega","navegar"];

  const CATS = [
    { id: "general", label: "Generales", icon: "ℹ️", questions: [
      { q: "¿Cómo funciona?", a: "Los servicios son completamente digitales, por lo cual no cuento con un local físico. Para iniciar cualquier proyecto, solicito un anticipo del 50% del costo total del servicio. Una vez terminado el trabajo, enviaré una muestra con marca de agua y en una resolución inferior para que puedas verificar el resultado antes de completar el pago.\n\nAl recibir el pago restante, correspondiente al 50%, realizaré la entrega final del material sin marca de agua y en la resolución o formato acordado.\n\nLos métodos de pago disponibles pueden variar según el país del cliente. Para pagos internacionales cuento con alternativas como USDC, transferencias ACH y PayPal, entre otras opciones disponibles según el caso.\n\n“No se hacen envíos físicos de ningún tipo, todo es digital”", k: ["como funciona", "como trabajas", "envios fisicos", "local fisico", "marca de agua"] },
      { q: "¿Cómo son los pagos?", a: "Acepto diferentes métodos de pago, tanto nacionales como internacionales. Las opciones disponibles son:\n\nUSDC (Polygon): Una de mis opciones preferidas para recibir pagos internacionales, debido a sus bajos costos de transferencia y rapidez de procesamiento. Coordino previamente la dirección y red correspondiente para realizar el pago.\n\nACH (Estados Unidos): Disponible para clientes que prefieran realizar transferencias bancarias desde Estados Unidos.\n\nTransferencia bancaria nacional: Disponible mediante Banco General, para pagos realizados desde Panamá.\n\nPayPal: Alternativa para clientes internacionales que prefieran pagar mediante esta plataforma. Se deben considerar las comisiones correspondientes.\n\nEl método de pago lo acuerdo previamente con el cliente, dependiendo de su país y de las alternativas que tenga disponibles.\n\nImportante: El importe acordado por el servicio debe recibirse íntegramente. Cualquier comisión, gasto de transferencia, conversión o costo de red generado por el método seleccionado deberá ser cubierto por el cliente.", k: ["pago", "pagos", "pagar", "forma de pago", "formas de pago", "metodo de pago", "metodos de pago", "paypal", "usdc", "ach", "banco general", "transferencia", "polygon"], link: "pricing" },
      { q: "¿Puedo pagar desde otro país?", a: "Sí, acepto pagos internacionales. Actualmente cuento con alternativas como USDC, transferencias ACH y PayPal. El método más conveniente dependerá de tu país, las opciones de pago disponibles y los costos asociados a cada operación.", k: ["otro pais", "desde el extranjero", "pago internacional", "pagos internacionales"] },
      { q: "¿Quién asume las comisiones del pago?", a: "El cliente deberá cubrir las comisiones y gastos adicionales que genere el método de pago seleccionado, incluyendo transferencias, recepción, conversiones de moneda o costos de red. El importe que debo recibir por el servicio será siempre el acordado previamente, sin deducciones.", k: ["comision", "comisiones", "quien paga las comisiones"] },
      { q: "¿Qué pasa si no tengo ninguno de los métodos de pago?", a: "No hay problema. Puedo revisar las alternativas disponibles para ambas partes y acordar el método de pago más conveniente antes de comenzar el proyecto.", k: ["no tengo paypal", "no tengo ninguno", "otro metodo de pago"] },
      { q: "¿Por qué se pide el 50% por adelantado?", a: "Para iniciar cualquier proyecto, solicito un pago del 50% del costo total del servicio por adelantado. Este pago inicial asegura que se reserve mi tiempo y permite comenzar a trabajar en el proyecto de manera organizada y responsable. El 50% restante deberá ser pagado una vez finalizado el trabajo y antes de realizar la entrega final de los archivos o productos.\n\nLos posibles gastos adicionales derivados del método de pago seleccionado, como comisiones de recepción, transferencias, conversiones de moneda o costos de red, deberán ser asumidos por el cliente, de manera que yo reciba el importe acordado por el servicio sin deducciones.\n\nEsta política busca evitar cancelaciones de última hora, garantizar el compromiso de ambas partes y mantener un proceso de trabajo transparente.", k: ["anticipo", "adelanto", "por adelantado", "50%", "abono"] },
      { q: "¿Cuál es el periodo de entrega?", a: "Puede variar de acuerdo con la cantidad de trabajo que tenga en el momento, antes me aseguro de avisarle mi disponibilidad, pueden ser de 1 a 5 días la entrega.", k: ["periodo de entrega", "tiempo de entrega", "cuanto tarda", "cuanto demora"] },
      { q: "¿Cuál es el costo?", a: "Los trabajos tienen diversos costos, ya que cada uno suele tener diferentes procedimientos para realizarse.", k: ["costo", "precio", "precios", "cuanto cuesta", "cuanto vale", "cuanto cobras", "tarifa"], link: "pricing" },
      { q: "¿Cómo es el envío de los archivos?", a: "Por correo (alta calidad), WhatsApp (calidad estándar), o alojamiento en la nube en el caso de archivos pesados.\n\nSea específico en cuanto a su solicitud, brinde la información necesaria desde el principio, cualquier cambio solicitado no establecido previamente, tiene costo adicional.", k: ["envio de archivos", "como recibo los archivos", "entrega de archivos"] },
      { q: "Ubicación e idioma de los proyectos", a: "Tanto nacional como internacional, idioma español o inglés.", k: ["ubicacion", "idioma", "ingles", "donde estas", "internacional"] },
      { q: "¿Cómo contactar y cuáles son los horarios?", a: "Para consultas, solicitudes de servicios o cotizaciones, puedes contactarme a través de mi correo electrónico.\n\nTambién puedes utilizar WhatsApp si esta opción se encuentra habilitada en mis canales de contacto.\n\nLos horarios de atención y disponibilidad para nuevos proyectos se coordinan previamente.", k: ["contacto", "contactar", "contactarte", "horario", "horarios", "whatsapp", "correo"], link: "faq" },
      { q: "Información extra", a: "En algunas secciones de este sitio web hay información adicional que es importante leer antes de solicitar un servicio. Por ello, recomiendo revisar cada página, incluyendo sus descripciones, notas y pies de foto, para conocer las condiciones correspondientes.\n\nEs importante proporcionar toda la información necesaria sobre el proyecto desde el principio. Cualquier modificación, elemento o solicitud adicional que no haya sido acordada inicialmente podrá generar un costo extra.\n\nSi detecto algún error atribuible a mi trabajo durante la entrega, realizaré la corrección correspondiente sin ningún costo adicional.\n\nRealizaré la entrega de los archivos finales una vez completado el pago total del servicio.", k: ["informacion extra", "error", "errores", "correccion sin costo", "condiciones"], link: "faq" },
      { q: "¿Quién eres / Sobre mí?", a: "Mi nombre es Juan Pablo (JP). Desde los 15 años empecé a utilizar herramientas de edición multimedia, tanto de video como imagen. Utilizo (Shacko) como seudónimo para ofrecer mis servicios de edición. Mi trabajo abarca la edición multimedia y el sector de informática (Windows). 🇵🇦 1995 🇵🇦", k: ["sobre mi", "quien eres"] },
    ] },
    { id: "photos", label: "Restauración y Edición de Fotos", icon: "🖼️", questions: [
      { q: "¿Se puede restaurar cualquier foto?", a: "No, hay fotos que están muy deterioradas por lo cual no es posible restaurarlas, se debe analizar el estado en el que se encuentra y así poder determinar si es apta para ser restaurada o no.", link: "photo_restoration" },
      { q: "¿Cuál es el precio por restaurar fotos?", a: "Cada restauración tiene un costo diferente, depende del daño y las ediciones a realizar, siempre se evalúa la foto antes para poder determinar el precio.", link: "pricing" },
      { q: "¿Cómo debo enviar la foto a restaurar?", a: "Se recomienda que las fotos deban estar escaneadas con un “Escáner físico”, aplicaciones como CamScanner o fotografías tomadas con el celular, no garantizan un trabajo adecuado, por lo cual la foto pierde muchos detalles en cuanto a calidad y nitidez." },
      { q: "¿Qué tipos de edición de fotografías ofreces?", a: "Ofrezco desde ajustes básicos de color, brillo, eliminación de elementos no deseados, corrección de ojos rojos, y retoques detallados como mejoras en la piel y cambios de fondo, foto carné, eventos festivos, etc..", link: "photo_editing" },
      { q: "¿Puedes eliminar objetos o personas de una fotografía?", a: "Sí, puedo eliminar elementos no deseados de una fotografía, siempre que el área afectada permita una edición realista, de lo contrario es preferible no llevar a cabo la edición." },
      { q: "¿Qué formatos aceptas para las fotografías?", a: "Acepto una amplia variedad de formatos, incluidos JPEG, PNG, TIFF, y RAW, pero prefiero trabajar con archivos de alta calidad para obtener mejores resultados." },
      { q: "¿En qué formato entregas las fotos editadas?", a: "Entrego las fotografías en el formato que prefiera el cliente, como JPEG para uso general o TIFF/PNG si necesita mayor calidad sin pérdida. También puedo ajustar la resolución según sus necesidades." },
      { q: "¿Cuánto cuesta la edición de una fotografía?", a: "El precio varía según la complejidad de la edición.", link: "pricing" },
      { q: "¿Pueden editar una foto para carné / identificación?", a: "Sí, realizamos edición de fotos tipo carné o identificación: ajuste de fondo, corrección de iluminación, recorte al formato requerido, etc. Visita la sección de Edición de Fotografías para ver muestras o escríbeme con los requisitos específicos.", link: "photo_editing", k: ["foto carne", "foto carnet", "carnet"] },
      { q: "¿Pueden quitar o cambiar el fondo de una foto?", a: "Sí, podemos eliminar o reemplazar el fondo de una fotografía según lo que necesites (fondo blanco para carné, fondo transparente, cambio de escenario, etc.). Cuéntame el estilo o color de fondo que deseas y te preparo la edición.", link: "photo_editing", k: ["cambiar fondo", "quitar fondo"] },
      { q: "¿Haces fondos de pantalla para móvil?", a: "Sí, puedo crear fondos de pantalla personalizados para móvil. Dime el estilo, colores o temática que deseas y te preparo opciones adaptadas a la resolución de tu dispositivo.", link: "mobile_wallpapers", k: ["fondo de pantalla", "fondos de pantalla", "wallpaper"] },
    ] },
    { id: "video", label: "Edición de Videos", icon: "🎬", questions: [
      { q: "¿Qué tipos de videos editas?", a: "Edito una amplia gama de videos, desde contenido promocional y corporativo hasta videos para redes sociales, bodas, eventos especiales, cocina, trabajos para la escuela, colegio, universidad, podcast, grabaciones de pantalla del escritorio y mucho más.", link: "video_editing" },
      { q: "¿Cómo debo enviar mis archivos de video?", a: "Puedes enviarme tus archivos a través de plataformas como Google Drive, WeTransfer o cualquier otro servicio de almacenamiento en la nube. Si son varios videos grabados y deben ir en secuencia, lo recomendable es que los nombres de los archivos estén ordenados; Ejemplo: video_01.mp4, video_02.mp4, video_03.mp4." },
      { q: "¿Puedo enviar videos grabados con mi teléfono o cámara?", a: "Sí, acepto videos grabados desde cualquier dispositivo. Solo asegúrate de que la calidad sea lo mejor posible, y verifica que las grabaciones estén en el formato adecuado (Horizontal o Vertical) así evito un formato final erróneo." },
      { q: "¿Qué formatos aceptas para la edición de video?", a: "Trabajo con los formatos de video más comunes, como MP4, MOV, AVI, y WMV. Si tienes un formato diferente, contáctame para verificar su compatibilidad." },
      { q: "¿Cuánto tarda la edición de un video?", a: "El tiempo de entrega depende de la complejidad del proyecto y la duración del video. Generalmente, los proyectos más sencillos pueden estar listos en 1-5 días laborales. Para proyectos más elaborados, proporciono un estimado una vez revisados los detalles." },
      { q: "¿Puedo solicitar revisiones después de editar el video?", a: "Sí, ofrezco un número limitado de revisiones gratuitas dependiendo del trabajo que solicites. Revisiones adicionales pueden tener un costo extra." },
      { q: "¿Qué elementos se pueden incluir en la edición de video?", a: "Puedo agregar música, subtítulos, transiciones, mejoras de audio, efectos especiales, gráficos animados, corrección de color, entre otros. Cuéntame qué necesitas y lo incluiré en la edición." },
      { q: "¿Puedo elegir la música de mi video?", a: "Claro, puedes proporcionar la música o elegir una de mi biblioteca de música libre de derechos. También puedo buscar música adecuada para tu proyecto." },
      { q: "¿Qué nivel de confidencialidad tienen mis videos?", a: "Garantizo total confidencialidad y seguridad con tu contenido. Tus videos no serán compartidos con terceros y se almacenarán de manera segura durante el proceso de edición." },
      { q: "¿Pueden compilar varios videos en uno solo?", a: "Sí, hacemos compilaciones de videos, ya sea para redes sociales, presentaciones o proyectos personales. También podemos sincronizar audio e imagen y aplicar corrección de color.", link: "video_editing", k: ["compilar", "compilacion", "compilaciones"] },
      { q: "¿Hacen overlay para Twitch (OBS)?", a: "Sí, diseñamos overlays para transmisiones en vivo (Twitch, OBS). Cuéntame el estilo que buscas y te preparo una propuesta adaptada a tu canal.", link: "video_editing", k: ["overlay", "overlays", "twitch", "obs"] },
    ] },
    { id: "audio", label: "Audio", icon: "🎵", questions: [
      { q: "¿Qué ediciones de audio ofrecen?", a: "Ofrecemos eliminación de ruido de fondo, separación de vocal e instrumental, ajuste de volumen, sincronización, recorte de audio, efectos de transición, cambio de formato (WAV, FLAC, MP3, OGG, Opus, WMA) y optimización para redes sociales. Se recomienda usar audífonos para revisar el resultado.", link: "audio_editing" },
      { q: "¿Pueden separar la voz de la música de una canción?", a: "Sí, realizamos separación de pistas (vocal e instrumental) para proyectos escolares, universitarios o de uso personal. También podemos limpiar el audio y equilibrar niveles.", link: "audio_editing" },
      { q: "¿Qué formatos de audio manejan?", a: "Trabajamos con WAV, FLAC, MP3, OGG, Opus y WMA. Si tienes otro formato, contáctame para verificar compatibilidad.", link: "audio_editing", k: ["formatos de audio"] },
      { q: "¿Pueden optimizar audio para redes sociales?", a: "Sí, ajusto el audio para que se escuche claro y con buen nivel en plataformas como YouTube, TikTok, Instagram y podcasts.", link: "audio_editing" },
    ] },
    { id: "stickers", label: "Stickers / Vectores", icon: "✨", questions: [
      { q: "¿Qué tipo de stickers o vectores puedo solicitar?", a: "Ofrezco stickers y vectores personalizados para cualquier propósito, desde diseños simples hasta gráficos detallados. Puedes pedir desde íconos, logotipos, personajes, hasta ilustraciones para impresión o uso digital." },
      { q: "¿En qué formato entregas los stickers y vectores?", a: "Entrego los stickers y vectores en formatos como SVG, EPS, PNG, y PDF, garantizando que se puedan utilizar tanto para impresión como para web." },
      { q: "¿Puedes convertir un sticker existente en vector?", a: "Sí, puedo convertir tus stickers o imágenes de baja resolución en vectores escalables, preservando la calidad y los detalles del diseño original.", k: ["vectorizar", "convertir imagen a vector"], link: "logos_stickers" },
      { q: "¿Puedo pedir ajustes después de recibir el diseño?", a: "Ofrezco un número limitado de revisiones gratuitas. Si necesitas cambios adicionales, puedo hacerlos por una tarifa adicional." },
      { q: "¿Cuál es el tiempo de entrega de stickers o vectores?", a: "El tiempo de entrega varía según la complejidad del diseño, pero en promedio tardo entre 1 a 7 días hábiles." },
      { q: "¿Haces logos?", a: "No, no hago logos ni creo marcas personales, las vectorizaciones suelen ser de elementos que ya han sido creados.", k: ["logo", "logos"] },
      { q: "¿Haces stickers para WhatsApp?", a: "Sí, puedo crear packs de stickers personalizados para WhatsApp. Se entregan listos para usar (formato adecuado y con fondo transparente cuando sea necesario).", link: "whatsapp_stickers", k: ["stickers para whatsapp", "sticker para whatsapp", "stickers de whatsapp"] },
      { q: "¿Ofreces impresión bajo demanda (POD)?", a: "No realizo la impresión bajo demanda (POD) directamente. Lo que ofrezco es el diseño y la preparación de archivos (stickers, ilustraciones, gráficos, etc.) optimizados y listos para que tú los utilices en un servicio de impresión bajo demanda. Consúltame los detalles de tu proyecto.", link: "pod", k: ["pod", "impresion bajo demanda", "print on demand"] },
      { q: "¿Haces fondos de pantalla para móvil?", a: "Sí, puedo crear fondos de pantalla personalizados para móvil. Dime el estilo, colores o temática que deseas y te preparo opciones adaptadas a la resolución de tu dispositivo.", link: "mobile_wallpapers" },
    ] },
    { id: "menus", label: "Menús de Comida", icon: "🍽️", questions: [
      { q: "¿Qué información necesito para diseñar un menú de comida?", a: "Para crear un menú, necesito el nombre del restaurante, si tiene el “logo” lo puede proporcionar, el mismo debe estar en buena calidad; la lista completa de platos con descripciones, precios, puede proporcionar un borrador en cuaderno o documento digital.", link: "food_menus" },
      { q: "¿Puedo incluir imágenes de los platos en el menú?", a: "Sí, puedes incluir imágenes de tus platos. Asegúrate de proporcionarlas en alta calidad para que se vean profesionales y atractivas en el diseño final." },
      { q: "¿Qué formatos de menú puedo solicitar?", a: "Ofrezco menús en formato digital (PDF, JPG, PNG) para compartir online o para imprimir. También puedo diseñar menús adaptados a redes sociales o aplicaciones móviles." },
      { q: "¿Es posible actualizar un menú existente?", a: "Sí, puedo realizar actualizaciones en menús ya diseñados, ya sea para cambiar precios, agregar nuevos platos o hacer cualquier otra modificación que necesites." },
      { q: "¿Qué estilos o temas ofreces para menús?", a: "Puedo partir de una base, una imagen que tenga de ejemplo u ofrecer algunas plantillas para que usted pueda decidir el que sea de su agrado." },
      { q: "¿Cuánto tarda el diseño de un menú?", a: "El tiempo de entrega depende de la complejidad del diseño y el nivel de detalle. Por lo general, un menú simple puede tardar entre 3 y 5 días hábiles. Diseños más complejos pueden requerir más tiempo." },
      { q: "¿Puedo pedir un menú impreso y uno digital a la vez?", a: "Sí, puedo crear ambos tipos de menús para que tengas opciones para imprimir y compartir digitalmente." },
      { q: "¿Qué hago si no tengo una idea clara del diseño del menú?", a: "No te preocupes, puedo asesorarte y presentarte propuestas basadas en el estilo de tu restaurante y tus necesidades. Cuento con plantillas y ejemplos que te pueden inspirar." },
    ] },
    { id: "cards", label: "Tarjetas de Presentación", icon: "💼", questions: [
      { q: "¿Qué información debe incluir mi tarjeta de presentación?", a: "Se recomienda incluir tu nombre, título o cargo, nombre de la empresa, logotipo, número de teléfono, correo electrónico y sitio web. También puedes incluir redes sociales o una dirección física si es relevante para tu negocio.", link: "business_cards" },
      { q: "No tengo logo para mi negocio, ¿puedes crear uno?", a: "No, no hago logos ni creo marcas personales, los logos suelen ser de elementos que ya han sido creados." },
      { q: "¿Puedo pedir un diseño personalizado para mi tarjeta?", a: "Sí, ofrezco diseños personalizados adaptados a tu identidad visual. También puedes elegir entre plantillas prediseñadas si prefieres una opción rápida y económica." },
      { q: "¿Haces tarjetas de presentación digitales?", a: "Las tarjetas de presentación son digitales las cuales puedes llevar el diseño a un lugar de impresión, a la vez que pueden ser utilizadas de manera digital." },
      { q: "¿En qué formato recibiré mi tarjeta digital?", a: "Las tarjetas digitales se entregan en formatos como PNG, JPG o PDF, según tu preferencia. Estos formatos son ideales para compartir en plataformas digitales o para imprimir." },
      { q: "¿Actualizas tarjetas de presentación digitales?", a: "Sí, si necesitas actualizar información en tu tarjeta, puedo realizar los cambios que requieras. Solo debes contactarme con los detalles a modificar." },
      { q: "¿Qué ventajas tienen las tarjetas digitales?", a: "Las tarjetas digitales son más fáciles de compartir, ecológicas, se pueden actualizar sin volver a imprimir y ofrecen más interactividad, como la inclusión de enlaces y códigos QR, se puede compartir por correo, WhatsApp, redes sociales, etc." },
    ] },
    { id: "documents", label: "Edición de Documentos", icon: "📄", questions: [
      { q: "¿Los documentos editados o restaurados tienen carácter legal?", a: "Ningún documento posee carácter legal, estos documentos tienen como objetivo para ser conservados personalmente o para trabajos para la escuela, colegio o universidad." },
      { q: "¿Qué tipo de documentos puedo enviar para editar?", a: "Puedes enviar documentos en formatos como PDF, Word, e imágenes que necesiten edición (por ejemplo, JPG, PNG) para ser modificados o mejorados.", link: "document_editing" },
      { q: "¿Qué servicios ofreces para la edición de documentos?", a: "Ofrezco servicios como corrección de textos, cambio de formato, restauración de documentos dañados, y modificaciones visuales en documentos (títulos, logos, sellos) en herramientas como Photoshop, Word o PDF." },
      { q: "¿Puedes editar imágenes o gráficos dentro de mis documentos?", a: "Sí, puedo modificar, agregar o eliminar imágenes, gráficos y cualquier otro elemento visual en documentos como PDF o archivos de Word." },
      { q: "¿Es posible cambiar el idioma de un documento?", a: "Sí, puedo traducir documentos manteniendo el diseño original, sin alterar el contenido, solo adaptándolo al idioma solicitado.", k: ["traducir documento", "traduccion"] },
      { q: "¿Cuánto tarda la edición de un documento?", a: "El tiempo depende del tipo de edición que necesite tu documento. Pequeñas correcciones pueden hacerse en unas horas, mientras que trabajos más detallados pueden tardar días." },
      { q: "¿Cómo se entregan los documentos editados?", a: "Los documentos editados se entregan en el formato que ha sido entregado, Word, PDF o en formato de imagen." },
      { q: "¿Puedes editar documentos con contenido sensible o legal?", a: "Sí, edito documentos importantes como diplomas o documentos oficiales, siempre manteniendo la confidencialidad y sin alterar la legalidad del documento, pero recuerda que no es de carácter legal para algún tipo de trámite." },
      { q: "¿Ofreces corrección ortográfica y gramatical?", a: "Sí, ofrezco revisión de textos para corregir errores ortográficos y gramaticales en documentos." },
      { q: "¿Puedo pedir modificaciones después de recibir el documento?", a: "Sí, puedes solicitar revisiones o modificaciones adicionales, y estaré encantado de hacer los ajustes necesarios según tus indicaciones, pero tendrá un precio adicional, ya que no fue establecido previamente." },
    ] },
    { id: "otros", label: "Otros / Computadoras", icon: "💻", questions: [
      { q: "¿Ofreces servicios de computación (PC / Windows)?", a: "Sí, ofrezco servicios de computación orientados a PC (Windows). Puedes contarme qué necesitas exactamente (optimización, mantenimiento, configuración, resolución de problemas, etc.) para ver cómo puedo ayudarte.", link: "computer_services" },
      { q: "¿Cuánto cuesta formatear una PC?", a: "El formateo tiene un costo de 35 USD. También ofrecemos combos: formateo + programas básicos (40 USD) y formateo + configuración de Windows + programas (50 USD).", link: "computer_services", k: ["formatear", "formatear una pc", "formateo", "precio del formateo"] },
      { q: "¿Cuánto cuesta instalar programas?", a: "La instalación de programas tiene un costo de 10 USD. Puedo instalar suites de oficina, navegadores, antivirus, drivers y más.", link: "computer_services", k: ["instalar programas", "instalacion de programas"] },
      { q: "¿Ofrecen soporte remoto?", a: "Sí, brindo soporte técnico remoto vía TeamViewer para resolver problemas sin necesidad de desplazamiento. Ideal para diagnósticos, configuraciones y optimización.", link: "computer_services", k: ["soporte remoto", "teamviewer"] },
      { q: "¿Eliminan programas innecesarios (bloatware)?", a: "Sí, elimino bloatware y programas innecesarios para mejorar el rendimiento y la limpieza del sistema.", link: "computer_services" },
      { q: "¿Configuran equipos nuevos?", a: "Sí, configuro equipos nuevos: sistema operativo, drivers, programas esenciales y personalización básica para que quede listo para usar.", link: "computer_services" },
      { q: "¿El formateo requiere entregar el equipo?", a: "El formateo y los servicios que requieren entrega física del equipo son para personas cercanas (conocidos o amigos de conocidos) por temas de ubicación. El resto de servicios (remotos) pueden ser de cualquier lugar.", link: "computer_services" },
      { q: "¿Reparan PCs lentas o con virus?", a: "Sí, diagnostico y soluciono problemas de rendimiento y seguridad en PC (Windows): eliminación de virus/malware, limpieza de archivos innecesarios, optimización del sistema, etc.", link: "computer_services" },
      { q: "¿Haces stickers para WhatsApp?", a: "Sí, puedo crear packs de stickers personalizados para WhatsApp. Se entregan listos para usar (formato adecuado y con fondo transparente cuando sea necesario).", link: "whatsapp_stickers" },
      { q: "¿Ofreces impresión bajo demanda (POD)?", a: "No realizo la impresión bajo demanda (POD) directamente. Lo que ofrezco es el diseño y la preparación de archivos (stickers, ilustraciones, gráficos, etc.) optimizados y listos para que tú los utilices en un servicio de impresión bajo demanda. Consúltame los detalles de tu proyecto.", link: "pod" },
      { q: "¿Haces fondos de pantalla para móvil?", a: "Sí, puedo crear fondos de pantalla personalizados para móvil. Dime el estilo, colores o temática que deseas y te preparo opciones adaptadas a la resolución de tu dispositivo.", link: "mobile_wallpapers" },
    ] },
  ];

  const T = {
    title: "Asistente SHACKO",
    greeting: "¡Hola! Soy el asistente de SHACKO.\n\nElige una categoría para ver las preguntas más comunes:",
    back: "← Atrás",
    clear: "🗑️ Limpiar",
    random: "🎲 Más preguntas",
    chooseQuestion: "Elige una pregunta:",
    send: "Enviar",
    notFound: "No encontré una respuesta exacta. Puedes elegir otra pregunta de la categoría, o revisar la sección de Preguntas Frecuentes para más información.",
    placeholder: "Escribe aquí...",
    navConfirm:      (l) => `Aquí tienes el acceso directo a ${l}:`,
    navKeyword:      (l) => `Puede que estés buscando ${l}. Aquí tienes el enlace:`,
    navGroupConfirm: (l) => `Sobre ${l} tengo varias secciones disponibles. ¿Cuál te interesa?`,
    navGroupKeyword: (l) => `¿Buscas algo de ${l}? Estas son las secciones disponibles:`
  };

  const cats     = CATS;
  const t        = T;
  const navVerbs = NAV_VERBS;
  const { pages, groups } = SECTION_CONFIG;

  let currentCategory = null;

  function normalize(text) {
    return text.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:()\"']/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  const STOPWORDS = new Set(["a", "al", "como", "con", "cual", "cuales", "cuanto", "de", "del", "desde", "donde", "el", "en", "es", "esta", "este", "hacer", "hago", "hay", "la", "las", "lo", "los", "me", "mi", "mis", "o", "para", "por", "puedo", "puede", "pueden", "puedes", "que", "quien", "se", "si", "son", "su", "tengo", "tiene", "tienen", "un", "una", "uno", "y", "yo", "ofreces", "haces", "tipo", "tipos"]);

  function tokens(text) {
    return [...new Set(normalize(text).split(" ")
      .filter(w => w && !STOPWORDS.has(w))
      .map(w => (w.length > 3 ? w.replace(/s$/, "") : w)))];
  }

  function findBestAnswer(userQuestion) {
    const q = normalize(userQuestion);
    if (q.length < 2) return null;
    const qt = tokens(q);
    let bestScore = 0, bestAnswer = null;
    cats.forEach(cat => cat.questions.forEach(item => {
      let score = 0;
      if (q === normalize(item.q)) score = 10;
      else {
        const it = tokens(item.q);
        const common = qt.filter(w => it.includes(w)).length;
        if (common) score = (2 * common) / (qt.length + it.length);
        (item.k || []).forEach(k => {
          const nk = normalize(k);
          if ((" " + q + " ").includes(" " + nk + " ")) score = Math.max(score, 0.6 + nk.length / 100);
        });
      }
      if (score > bestScore) { bestScore = score; bestAnswer = item.a; }
    }));
    return bestScore >= 0.5 ? bestAnswer : null;
  }

  function resolveDestination(q) {
    let bestPageKey = null, bestLen = 0;
    for (const key in pages) {
      for (const pat of pages[key].patterns) {
        const np = normalize(pat);
        if (np && q.includes(np) && np.length > bestLen) {
          bestLen = np.length; bestPageKey = key;
        }
      }
    }
    if (bestPageKey) return { type: "page", key: bestPageKey };

    let bestGroupKey = null, bestGroupLen = 0;
    for (const gkey in groups) {
      for (const pat of groups[gkey].patterns) {
        const np = normalize(pat);
        if (np && q.includes(np) && np.length > bestGroupLen) {
          bestGroupLen = np.length; bestGroupKey = gkey;
        }
      }
    }
    if (bestGroupKey) {
      const pageKeys = Object.keys(pages).filter(k => pages[k].group === bestGroupKey);
      if (pageKeys.length === 1) return { type: "page", key: pageKeys[0] };
      if (pageKeys.length > 1)  return { type: "group", group: bestGroupKey, pages: pageKeys };
    }
    return null;
  }

  function tryResolveNav(text, requireVerb) {
    const q = normalize(text);
    if (requireVerb) {
      const hasVerb = navVerbs.some(v => (" " + q + " ").includes(" " + normalize(v) + " "));
      if (!hasVerb) return null;
    }
    return resolveDestination(q);
  }

  function createChatUI() {
    const btn = document.createElement("div");
    btn.id = "shacko-chat-btn";
    btn.innerHTML = "💬";
    btn.title = t.title;
    btn.style.cssText = "position:fixed;bottom:24px;right:24px;width:56px;height:56px;background:#e85d04;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;cursor:pointer;z-index:99999;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:transform .2s,box-shadow .2s;";
    btn.onmouseover = () => { btn.style.transform = "scale(1.08)"; btn.style.boxShadow = "0 6px 20px rgba(232,93,4,.45)"; };
    btn.onmouseout  = () => { btn.style.transform = "scale(1)";    btn.style.boxShadow = "0 4px 14px rgba(0,0,0,.35)"; };

    const chat = document.createElement("div");
    chat.id = "shacko-chat-window";
    chat.style.cssText = "position:fixed;bottom:90px;right:24px;width:360px;max-width:95vw;height:520px;background:#1a1a1a;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.55);display:none;flex-direction:column;z-index:99999;overflow:hidden;border:1px solid #333;font-family:system-ui,-apple-system,sans-serif;";

    chat.innerHTML = `
      <div style="background:#e85d04;color:#fff;padding:12px 14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;flex-shrink:0;">
        <span>${t.title}</span>
        <div style="display:flex;gap:10px;align-items:center;">
          <button id="shacko-clear" title="${t.clear}" style="background:transparent;border:none;color:#fff;cursor:pointer;font-size:15px;padding:2px 4px;">🗑️</button>
          <span id="shacko-chat-close" style="cursor:pointer;font-size:22px;line-height:1;padding:0 4px;">×</span>
        </div>
      </div>
      <div id="shacko-chat-messages" style="flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#161616;"></div>
      <div id="shacko-nav" style="padding:8px 12px;border-top:1px solid #333;display:none;gap:8px;background:#1a1a1a;flex-shrink:0;"></div>
      <div style="padding:10px 12px;border-top:1px solid #333;display:flex;gap:8px;background:#1a1a1a;flex-shrink:0;">
        <input id="shacko-chat-input" type="text" placeholder="${t.placeholder}" autocomplete="off" style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid #444;background:#2a2a2a;color:#fff;outline:none;font-size:13.5px;">
        <button id="shacko-chat-send" style="background:#e85d04;color:#fff;border:none;padding:0 16px;border-radius:10px;cursor:pointer;font-weight:600;font-size:13.5px;">${t.send}</button>
      </div>`;

    document.body.appendChild(btn);
    document.body.appendChild(chat);

    const messages = chat.querySelector("#shacko-chat-messages");
    const input    = chat.querySelector("#shacko-chat-input");
    const sendBtn  = chat.querySelector("#shacko-chat-send");
    const closeBtn = chat.querySelector("#shacko-chat-close");
    const clearBtn = chat.querySelector("#shacko-clear");
    const nav      = chat.querySelector("#shacko-nav");

    function addMessage(text, isUser = false) {
      const div = document.createElement("div");
      div.style.cssText = "max-width:90%;padding:10px 13px;border-radius:14px;line-height:1.45;font-size:13.5px;white-space:pre-wrap;word-break:break-word;" +
        (isUser
          ? "align-self:flex-end;background:#e85d04;color:#fff;border-bottom-right-radius:4px;"
          : "align-self:flex-start;background:#2c2c2c;color:#eee;border-bottom-left-radius:4px;");
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
      return div;
    }

    function addLinkButton(pageKey) {
      const page = pages[pageKey];
      if (!page) return;
      const a = document.createElement("a");
      a.href = page.url;
      a.textContent = `${page.label} →`;
      a.style.cssText = "align-self:flex-start;display:inline-block;background:#e85d04;color:#fff;padding:9px 14px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:600;margin-top:4px;transition:background .15s;";
      a.onmouseover = () => { a.style.background = "#c94f00"; };
      a.onmouseout  = () => { a.style.background = "#e85d04"; };
      messages.appendChild(a);
      messages.scrollTop = messages.scrollHeight;
    }

    function addGroupOptions(pageKeys) {
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:6px;";
      pageKeys.forEach(key => {
        const page = pages[key];
        if (!page) return;
        const a = document.createElement("a");
        a.href = page.url;
        a.textContent = `${page.label} →`;
        a.style.cssText = "background:#2c2c2c;color:#eee;border:1px solid #444;border-radius:12px;padding:11px 14px;font-size:13.5px;cursor:pointer;text-align:left;text-decoration:none;transition:background .15s,border-color .15s;font-weight:500;";
        a.onmouseover = () => { a.style.background = "#3a3a3a"; a.style.borderColor = "#e85d04"; };
        a.onmouseout  = () => { a.style.background = "#2c2c2c"; a.style.borderColor = "#444"; };
        wrap.appendChild(a);
      });
      messages.appendChild(wrap);
      messages.scrollTop = messages.scrollHeight;
    }

    function clearMessages() { messages.innerHTML = ""; }

    function chipStyle(primary = false) {
      return `background:${primary ? "#e85d04" : "#2c2c2c"};color:#fff;border:1px solid ${primary ? "#e85d04" : "#444"};border-radius:20px;padding:6px 12px;font-size:12.5px;cursor:pointer;transition:background .15s;`;
    }

    function showNav(showBack = true) {
      nav.style.display = "flex"; nav.innerHTML = "";
      if (showBack) {
        const b = document.createElement("button");
        b.textContent = t.back; b.style.cssText = chipStyle(true);
        b.onclick = () => showCategories();
        nav.appendChild(b);
      }
      if (currentCategory) {
        const b = document.createElement("button");
        b.textContent = t.random; b.style.cssText = chipStyle(false);
        b.onclick = () => showQuestions(currentCategory, true);
        nav.appendChild(b);
      }
    }
    function hideNav() { nav.style.display = "none"; nav.innerHTML = ""; }

    function showCategories() {
      currentCategory = null; hideNav(); clearMessages();
      addMessage(t.greeting);
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:6px;";
      cats.forEach(cat => {
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = `${cat.icon}  ${cat.label}`;
        b.style.cssText = "background:#2c2c2c;color:#eee;border:1px solid #444;border-radius:12px;padding:11px 14px;font-size:14px;cursor:pointer;text-align:left;transition:background .15s,border-color .15s;";
        b.onmouseover = () => { b.style.background = "#3a3a3a"; b.style.borderColor = "#e85d04"; };
        b.onmouseout  = () => { b.style.background = "#2c2c2c"; b.style.borderColor = "#444"; };
        b.onclick = () => { currentCategory = cat.id; showQuestions(cat.id); };
        wrap.appendChild(b);
      });
      messages.appendChild(wrap);
      messages.scrollTop = messages.scrollHeight;
    }

    function showQuestions(catId, randomize = false) {
      const cat = cats.find(c => c.id === catId);
      if (!cat) return;
      clearMessages();
      addMessage(`${cat.icon} ${cat.label}\n\n${t.chooseQuestion}`);
      let list = [...cat.questions];
      if (randomize && list.length > 4) list = list.sort(() => Math.random() - 0.5).slice(0, Math.min(5, list.length));
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:7px;margin-top:6px;";
      list.forEach(item => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = item.q;
        b.style.cssText = "background:#2c2c2c;color:#eee;border:1px solid #444;border-radius:12px;padding:10px 13px;font-size:13px;cursor:pointer;text-align:left;transition:background .15s,border-color .15s;line-height:1.35;";
        b.onmouseover = () => { b.style.background = "#3a3a3a"; b.style.borderColor = "#e85d04"; };
        b.onmouseout  = () => { b.style.background = "#2c2c2c"; b.style.borderColor = "#444"; };
        b.onclick = () => showAnswer(item);
        wrap.appendChild(b);
      });
      messages.appendChild(wrap);
      showNav(true);
      messages.scrollTop = messages.scrollHeight;
    }

    function showAnswer(item) {
      clearMessages();
      addMessage(item.q, true);
      setTimeout(() => {
        addMessage(item.a);
        if (item.link) addLinkButton(item.link);
        showNav(true);
      }, 350);
    }

    function handleNavDestination(dest, confirmFn, keywordFn) {
      if (dest.type === "page") {
        addMessage(confirmFn(pages[dest.key].label));
        addLinkButton(dest.key);
      } else if (dest.type === "group") {
        addMessage(confirmFn(groups[dest.group].label));
        addGroupOptions(dest.pages);
      }
      showNav(true);
    }

    function handleSend() {
      const text = input.value.trim();
      if (!text) return;
      addMessage(text, true); input.value = ""; input.focus();
      setTimeout(() => {
        const navDest = tryResolveNav(text, true);
        if (navDest) return handleNavDestination(navDest, t.navConfirm, t.navGroupConfirm);

        const answer = findBestAnswer(text);
        if (answer) { addMessage(answer); showNav(true); return; }

        const kwDest = tryResolveNav(text, false);
        if (kwDest) return handleNavDestination(kwDest, t.navKeyword, t.navGroupKeyword);

        addMessage(t.notFound);
        addLinkButton("faq");
        showNav(true);
      }, 400);
    }

    sendBtn.onclick = handleSend;
    input.onkeydown = (e) => { if (e.key === "Enter") handleSend(); };
    clearBtn.onclick = () => { currentCategory = null; showCategories(); };
    btn.onclick = () => {
      const isOpen = chat.style.display === "flex";
      chat.style.display = isOpen ? "none" : "flex";
      if (!isOpen) {
        if (messages.children.length === 0) showCategories();
        setTimeout(() => input.focus(), 50);
      }
    };
    closeBtn.onclick = () => { chat.style.display = "none"; };

    showCategories();
  }

  function initShackoChat() {
    if (document.getElementById("shacko-chat-btn")) return;
    createChatUI();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShackoChat);
  } else {
    initShackoChat();
  }
})();