// Each row contains Magyar, English, Español and Français, in that order.
export const languages = ['hu', 'en', 'es', 'fr'];
const languageKey = 'teli-muhely-language';
const messages = {
  brand: ['Téli műhely', 'Winter Workshop', 'Taller de invierno', 'Atelier d’hiver'],
  subtitle: ['Karácsonyfa-díszítő', 'Christmas tree decorator', 'Decorador de árbol de Navidad', 'Décoration du sapin de Noël'],
  language: ['Nyelv', 'Language', 'Idioma', 'Langue'],
  save: ['Mentés', 'Save', 'Guardar', 'Enregistrer'],
  photo: ['Kép mentése', 'Save image', 'Guardar imagen', 'Enregistrer l’image'],
  stageAria: ['Forgatható háromdimenziós karácsonyfa', 'Rotatable 3D Christmas tree', 'Árbol de Navidad giratorio en 3D', 'Sapin de Noël 3D orientable'],
  viewportAria: ['3D játéktér. Húzással forgatható.', '3D play area. Drag to rotate.', 'Zona de juego 3D. Arrastra para girar.', 'Espace de jeu 3D. Faites glisser pour tourner.'],
  stage: ['3D játéktér', '3D play area', 'Zona de juego 3D', 'Espace de jeu 3D'],
  countOne: ['{count} dísz', '{count} ornament', '{count} adorno', '{count} décoration'],
  countOther: ['{count} dísz', '{count} ornaments', '{count} adornos', '{count} décorations'],
  camera: ['Kamera', 'Camera', 'Cámara', 'Caméra'],
  zoomIn: ['Nagyítás', 'Zoom in', 'Acercar', 'Zoom avant'],
  zoomOut: ['Kicsinyítés', 'Zoom out', 'Alejar', 'Zoom arrière'],
  resetView: ['Kamera alaphelyzet', 'Reset view', 'Restablecer vista', 'Réinitialiser la vue'],
  rotate: ['Automatikus forgatás', 'Auto-rotate', 'Giro automático', 'Rotation automatique'],
  loading: ['A fenyő készül…', 'Getting the tree ready…', 'Preparando el árbol…', 'Préparation du sapin…'],
  webglError: ['A játékhoz WebGL-képes böngésző és engedélyezett hardveres gyorsítás szükséges.', 'This game requires a WebGL-capable browser with hardware acceleration enabled.', 'El juego requiere un navegador compatible con WebGL y la aceleración por hardware activada.', 'Le jeu nécessite un navigateur compatible WebGL avec l’accélération matérielle activée.'],
  eyebrow: ['A TE KARÁCSONYOD', 'YOUR CHRISTMAS', 'TU NAVIDAD', 'VOTRE NOËL'],
  decorations: ['Díszítőelemek', 'Decorations', 'Decoraciones', 'Décorations'],
  undo: ['Visszavonás', 'Undo', 'Deshacer', 'Annuler'],
  categories: ['Díszkategóriák', 'Decoration categories', 'Categorías de adornos', 'Catégories de décorations'],
  palette: ['Választható díszek', 'Available ornaments', 'Adornos disponibles', 'Décorations disponibles'],
  settings: ['Dísz beállításai', 'Ornament settings', 'Ajustes del adorno', 'Réglages de la décoration'],
  selected: ['Kijelölt dísz', 'Selected ornament', 'Adorno seleccionado', 'Décoration sélectionnée'],
  noSelection: ['Nincs kijelölve', 'Nothing selected', 'Ningún adorno seleccionado', 'Aucune sélection'],
  color: ['Szín', 'Color', 'Color', 'Couleur'],
  restoreColor: ['Alapértelmezett', 'Default color', 'Color original', 'Couleur d’origine'],
  size: ['Méret', 'Size', 'Tamaño', 'Taille'],
  angle: ['Forgatás', 'Rotation', 'Rotación', 'Rotation'],
  gloss: ['Fényesség', 'Shine', 'Brillo', 'Brillance'],
  placeMode: ['+ Elhelyezés', '+ Place', '+ Colocar', '+ Placer'],
  editMode: ['Szerkesztés', 'Edit', 'Editar', 'Modifier'],
  moveSelected: ['Kijelölt dísz áthelyezése', 'Move selected ornament', 'Mover adorno seleccionado', 'Déplacer la décoration sélectionnée'],
  cancelMove: ['Áthelyezés megszakítása', 'Cancel move', 'Cancelar movimiento', 'Annuler le déplacement'],
  deleteSelected: ['Kijelölt dísz törlése', 'Remove selected ornament', 'Eliminar adorno seleccionado', 'Supprimer la décoration sélectionnée'],
  mood: ['Hangulat', 'Atmosphere', 'Ambiente', 'Ambiance'],
  roomTitle: ['Szobabelső', 'Room background', 'Interior', 'Décor intérieur'],
  roomLoading: ['A háttér betöltése…', 'Loading the background…', 'Cargando el fondo…', 'Chargement du décor…'],
  roomLoadError: ['Nem sikerült betölteni a szobát. Próbáld újra.', 'Could not load the room. Please try again.', 'No se pudo cargar la habitación. Inténtalo de nuevo.', 'Impossible de charger le décor. Réessayez.'],
  'room.studio': ['Egyszerű háttér', 'Simple background', 'Fondo sencillo', 'Fond simple'],
  'room.classic': ['Klasszikus nappali', 'Classic living room', 'Salón clásico', 'Salon classique'],
  'room.scandinavian': ['Skandináv otthon', 'Scandinavian home', 'Hogar escandinavo', 'Intérieur scandinave'],
  'room.palace': ['Elegáns kastély', 'Elegant palace', 'Palacio elegante', 'Château élégant'],
  'room.chalet': ['Hegyi faház', 'Mountain chalet', 'Chalé de montaña', 'Chalet de montagne'],
  'room.modern': ['Modern városi lakás', 'Modern city apartment', 'Apartamento urbano', 'Appartement moderne'],
  'room.workshop': ['A Mikulás műhelye', 'Santa’s workshop', 'Taller de Papá Noel', 'Atelier du Père Noël'],
  lighting: ['Megvilágítás', 'Lighting', 'Iluminación', 'Éclairage'],
  day: ['✧ Nappal', '✧ Day', '✧ Día', '✧ Jour'],
  night: ['☾ Este', '☾ Night', '☾ Noche', '☾ Nuit'],
  blink: ['Fényfüzér villogása', 'Twinkling lights', 'Luces intermitentes', 'Guirlande scintillante'],
  backgroundMusic: ['Háttérzene', 'Background music', 'Música de fondo', 'Musique de fond'],
  musicOff: ['Nincs zene', 'No music', 'Sin música', 'Sans musique'],
  musicError: ['Nem sikerült elindítani a zenét. Próbáld újra.', 'Could not play the music. Try again.', 'No se ha podido reproducir la música. Inténtalo de nuevo.', 'Impossible de lire la musique. Réessayez.'],
  sway: ['Díszek finom lengése', 'Gentle ornament sway', 'Balanceo suave de adornos', 'Balancement des décorations'],
  decorate: ['Varázsdíszítés', 'Magic decorating', 'Decoración mágica', 'Décoration magique'],
  clear: ['Fa ürítése', 'Clear tree', 'Quitar adornos', 'Vider le sapin'],
  guide: ['Húzás: forgatás · Görgő / két ujj: zoom · Kattintás: elhelyezés vagy kijelölés.', 'Drag: rotate · Scroll / pinch: zoom · Click or tap: place or select.', 'Arrastra: girar · Rueda / pellizco: zoom · Pulsa: colocar o seleccionar.', 'Glisser : tourner · Molette / pince : zoom · Cliquer ou toucher : placer ou sélectionner.'],
  hintPlace: ['Válassz díszt, majd kattints a fa egyik ágára.', 'Choose an ornament, then click or tap a branch.', 'Elige un adorno y pulsa una rama.', 'Choisissez une décoration, puis cliquez sur une branche.'],
  hintGift: ['Kattints a fa körüli szőnyegre.', 'Click or tap the rug around the tree.', 'Pulsa la alfombra alrededor del árbol.', 'Cliquez ou touchez le tapis autour du sapin.'],
  hintLights: ['Kattints a fára újabb fényfüzérhez.', 'Click or tap the tree to add another light string.', 'Pulsa el árbol para añadir otra guirnalda de luces.', 'Cliquez ou touchez le sapin pour ajouter une autre guirlande lumineuse.'],
  hintTop: ['A csúcsdísz a fa tetejére kerül.', 'The topper goes on top of the tree.', 'El adorno de la punta se coloca en lo alto del árbol.', 'La décoration de cime se place au sommet du sapin.'],
  hintEdit: ['Kattints egy díszre a kijelöléshez.', 'Click or tap an ornament to select it.', 'Pulsa un adorno para seleccionarlo.', 'Cliquez ou touchez une décoration pour la sélectionner.'],
  hintSelected: ['Módosítsd a kijelölt díszt, vagy kattints másikra.', 'Edit the selected ornament or choose another one.', 'Edita el adorno seleccionado o elige otro.', 'Modifiez la décoration sélectionnée ou choisissez-en une autre.'],
  hintMove: ['Kattints az új helyre a dísz áthelyezéséhez.', 'Click or tap a new spot to move the ornament.', 'Pulsa una nueva ubicación para mover el adorno.', 'Cliquez ou touchez un nouvel emplacement pour déplacer la décoration.'],
  saved: ['A karácsonyfa elmentve.', 'Your Christmas tree is saved.', 'Tu árbol de Navidad se ha guardado.', 'Votre sapin de Noël a été enregistré.'],
  saveError: ['A böngészőben nem sikerült menteni.', 'Could not save in this browser.', 'No se ha podido guardar en este navegador.', 'Impossible d’enregistrer dans ce navigateur.'],
  maxDecorations: ['Legfeljebb 300 dísz helyezhető el.', 'You can place up to 300 ornaments.', 'Puedes colocar hasta 300 adornos.', 'Vous pouvez placer jusqu’à 300 décorations.'],
  lightsAdded: ['Fényfüzér elhelyezve.', 'Light string added.', 'Guirnalda de luces añadida.', 'Guirlande lumineuse ajoutée.'],
  topperAdded: ['Csúcsdísz elhelyezve.', 'Tree topper added.', 'Adorno de la punta añadido.', 'Décoration de cime ajoutée.'],
  removed: ['Dísz eltávolítva.', 'Ornament removed.', 'Adorno eliminado.', 'Décoration supprimée.'],
  undone: ['Visszavonva.', 'Undone.', 'Acción deshecha.', 'Action annulée.'],
  photoError: ['Nem sikerült képet menteni.', 'Could not save the image.', 'No se ha podido guardar la imagen.', 'Impossible d’enregistrer l’image.'],
  photoReady: ['A kép elkészült.', 'Your image is ready.', 'Tu imagen está lista.', 'Votre image est prête.'],
  photoFilename: ['karacsonyfam.png', 'my-christmas-tree.png', 'mi-arbol-de-navidad.png', 'mon-sapin-de-noel.png'],
  confirmClear: ['Biztosan eltávolítod az összes díszt?', 'Remove all decorations from the tree?', '¿Quieres quitar todos los adornos del árbol?', 'Supprimer toutes les décorations du sapin ?'],
  cleared: ['A fa újra díszíthető.', 'The tree is ready to decorate again.', 'El árbol está listo para volver a decorarse.', 'Le sapin est prêt à être décoré à nouveau.'],
  confirmDecorate: ['A varázsdíszítés lecseréli a jelenlegi díszeket. Folytatod?', 'Magic decorating will replace your current ornaments. Continue?', 'La decoración mágica sustituirá los adornos actuales. ¿Continuar?', 'La décoration magique remplacera les décorations actuelles. Continuer ?'],
  decorated: ['Megérkezett a karácsonyi varázslat!', 'Christmas magic has arrived!', '¡Ha llegado la magia de la Navidad!', 'La magie de Noël est arrivée !'],
  moved: ['Dísz áthelyezve.', 'Ornament moved.', 'Adorno movido.', 'Décoration déplacée.'],
  ornamentSelected: ['{name} kijelölve.', 'Selected: {name}.', 'Selección: {name}.', 'Sélection : {name}.'],
  'cat.baubles': ['Gömbök', 'Baubles', 'Bolas', 'Boules'],
  'cat.lights': ['Fények', 'Lights', 'Luces', 'Lumières'],
  'cat.ribbons': ['Szalagok', 'Ribbons', 'Lazos', 'Rubans'],
  'cat.toppers': ['Csúcsdíszek', 'Tree toppers', 'Puntas', 'Cimes'],
  'cat.figures': ['Figurák', 'Figurines', 'Figuras', 'Figurines'],
  'cat.gifts': ['Ajándékok', 'Gifts', 'Regalos', 'Cadeaux'],
  'item.red': ['Piros üveg', 'Red glass', 'Vidrio rojo', 'Verre rouge'],
  'item.gold': ['Arany', 'Gold', 'Dorado', 'Doré'],
  'item.silver': ['Ezüst', 'Silver', 'Plateado', 'Argenté'],
  'item.blue': ['Kék üveg', 'Blue glass', 'Vidrio azul', 'Verre bleu'],
  'item.pearl': ['Gyöngyház', 'Pearl', 'Nácar', 'Nacre'],
  'item.ribbed': ['Bordázott', 'Ribbed', 'Estriada', 'Côtelée'],
  'item.warm': ['Meleg fehér', 'Warm white', 'Blanco cálido', 'Blanc chaud'],
  'item.multi': ['Színes fények', 'Multicolored lights', 'Luces multicolor', 'Lumières multicolores'],
  'item.ice': ['Jégfehér', 'Ice white', 'Blanco hielo', 'Blanc glacé'],
  'item.bowred': ['Bársonymasni', 'Velvet bow', 'Lazo de terciopelo', 'Nœud en velours'],
  'item.bowgold': ['Aranymasni', 'Gold bow', 'Lazo dorado', 'Nœud doré'],
  'item.bowwhite': ['Selyemmasni', 'Silk bow', 'Lazo de seda', 'Nœud en soie'],
  'item.star': ['Aranycsillag', 'Gold star', 'Estrella dorada', 'Étoile dorée'],
  'item.spire': ['Üvegcsúcs', 'Glass finial', 'Punta de vidrio', 'Cime en verre'],
  'item.snowflake': ['Hópehely', 'Snowflake', 'Copo de nieve', 'Flocon de neige'],
  'item.candy': ['Cukorpálca', 'Candy cane', 'Bastón de caramelo', 'Sucre d’orge'],
  'item.bell': ['Aranycsengő', 'Gold bell', 'Campana dorada', 'Clochette dorée'],
  'item.giftred': ['Piros doboz', 'Red gift box', 'Caja roja', 'Cadeau rouge'],
  'item.giftgreen': ['Zöld doboz', 'Green gift box', 'Caja verde', 'Cadeau vert'],
  'item.giftcream': ['Krém doboz', 'Cream gift box', 'Caja crema', 'Cadeau crème']
};

export function preferredLanguage(saved, browserLanguages = []) {
  if (languages.includes(saved)) return saved;
  for (const locale of browserLanguages) {
    const candidate = String(locale).toLowerCase().split(/[-_]/)[0];
    if (languages.includes(candidate)) return candidate;
  }
  return 'en';
}

let current = 'hu';
export function getLanguage() { return current; }
export function t(key, params = {}) {
  const values = messages[key];
  const value = values?.[languages.indexOf(current)] ?? values?.[0] ?? key;
  return value.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match);
}
export function ornamentCount(count) {
  return t(count === 1 ? 'countOne' : 'countOther', {count});
}
export function applyLanguage() {
  document.documentElement.lang = current;
  document.title = t('brand') + ' — ' + t('subtitle');
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t(node.dataset.i18n);
  for (const node of document.querySelectorAll('[data-i18n-aria]')) node.setAttribute('aria-label', t(node.dataset.i18nAria));
  for (const node of document.querySelectorAll('[data-i18n-title]')) node.title = t(node.dataset.i18nTitle);
  const picker = document.getElementById('language');
  if (picker) picker.value = current;
}
export function setLanguage(next, persist = true) {
  if (!languages.includes(next)) return false;
  current = next;
  if (persist) { try { localStorage.setItem(languageKey, next); } catch {} }
  applyLanguage();
  return true;
}
export function initializeLanguage() {
  let saved;
  try { saved = localStorage.getItem(languageKey); } catch {}
  setLanguage(preferredLanguage(saved, navigator.languages?.length ? navigator.languages : [navigator.language]), false);
}
