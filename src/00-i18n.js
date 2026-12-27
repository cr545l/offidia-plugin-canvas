// ---- Words --------------------------------------------------------------------------------------------
const t = offidia.i18n({
  en: {
    page: 'Canvas', block: 'Drawing', kw: 'handwriting draw ink pen diagram whiteboard', snap: 'Drawing ({n} items)', empty: 'Write, draw or add a shape', emptyView: 'Empty canvas',
    select: 'Select', lasso: 'Lasso', hand: 'Move the canvas', pen: 'Pen', highlighter: 'Highlighter', eraser: 'Eraser', rect: 'Rectangle', ellipse: 'Ellipse', diamond: 'Diamond', arrow: 'Arrow', line: 'Line', text: 'Text', note: 'Sticky note',
    color: 'Color {n}', size: 'Size {n}', fill: 'Fill', dash: 'Dashed line', bg: 'Background: {name}', dots: 'dots', grid: 'grid', lines: 'lines', plain: 'plain', finger: 'Draw with a finger',
    undo: 'Undo', redo: 'Redo', zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomReset: 'Zoom to 100%', fit: 'Show everything', del: 'Delete', dup: 'Duplicate', front: 'Bring to front', back: 'Send to back', image: 'Copy as image',
    copied: 'Copied as an image. Paste it into a page or another app.', copyFail: 'The browser did not allow copying.', full: 'This canvas is full. Continue on a new canvas.', used: '{n}% full', saveFail: 'The drawing was not saved: {why}', newer: 'Made with a newer version of Canvas. Update the plugin to edit it.',
  },
  ko: {
    page: '캔버스', block: '그림', kw: '손글씨 필기 그리기 펜 다이어그램 화이트보드', snap: '그림 (항목 {n}개)', empty: '쓰거나 그리거나 도형을 넣어 보세요', emptyView: '빈 캔버스',
    select: '선택', lasso: '올가미', hand: '캔버스 이동', pen: '펜', highlighter: '형광펜', eraser: '지우개', rect: '사각형', ellipse: '타원', diamond: '마름모', arrow: '화살표', line: '선', text: '텍스트', note: '스티커 메모',
    color: '색 {n}', size: '굵기 {n}', fill: '채우기', dash: '점선', bg: '배경: {name}', dots: '점', grid: '모눈', lines: '줄', plain: '없음', finger: '손가락으로 그리기',
    undo: '실행 취소', redo: '다시 실행', zoomIn: '확대', zoomOut: '축소', zoomReset: '100%로 보기', fit: '모두 보기', del: '삭제', dup: '복제', front: '맨 앞으로', back: '맨 뒤로', image: '이미지로 복사',
    copied: '이미지로 복사했습니다. 페이지나 다른 앱에 붙여넣으세요.', copyFail: '브라우저가 복사를 허용하지 않았습니다.', full: '이 캔버스가 가득 찼습니다. 새 캔버스에 이어서 그리세요.', used: '{n}% 사용', saveFail: '그림을 저장하지 못했습니다: {why}', newer: '더 새 버전의 캔버스로 만든 그림입니다. 편집하려면 플러그인을 업데이트하세요.',
  },
  ja: {
    page: 'キャンバス', block: '図', kw: '手書き 描画 ペン 図 ホワイトボード', snap: '図（{n}項目）', empty: '書く、描く、図形を追加する', emptyView: '空のキャンバス',
    select: '選択', lasso: '投げ縄', hand: 'キャンバスを移動', pen: 'ペン', highlighter: '蛍光ペン', eraser: '消しゴム', rect: '四角形', ellipse: '楕円', diamond: 'ひし形', arrow: '矢印', line: '線', text: 'テキスト', note: '付箋',
    color: '色 {n}', size: '太さ {n}', fill: '塗りつぶし', dash: '破線', bg: '背景: {name}', dots: 'ドット', grid: '方眼', lines: '罫線', plain: 'なし', finger: '指で描く',
    undo: '元に戻す', redo: 'やり直す', zoomIn: '拡大', zoomOut: '縮小', zoomReset: '100%で表示', fit: 'すべて表示', del: '削除', dup: '複製', front: '最前面へ', back: '最背面へ', image: '画像としてコピー',
    copied: '画像としてコピーしました。ページや他のアプリに貼り付けてください。', copyFail: 'ブラウザがコピーを許可しませんでした。', full: 'このキャンバスはいっぱいです。新しいキャンバスに続けてください。', used: '{n}% 使用', saveFail: '図を保存できませんでした: {why}', newer: 'より新しいバージョンのキャンバスで作られています。編集するにはプラグインを更新してください。',
  },
  zh: {
    page: '画布', block: '绘图', kw: '手写 绘画 笔 图表 白板', snap: '绘图（{n} 项）', empty: '书写、绘画或添加形状', emptyView: '空白画布',
    select: '选择', lasso: '套索', hand: '移动画布', pen: '钢笔', highlighter: '荧光笔', eraser: '橡皮擦', rect: '矩形', ellipse: '椭圆', diamond: '菱形', arrow: '箭头', line: '直线', text: '文本', note: '便签',
    color: '颜色 {n}', size: '粗细 {n}', fill: '填充', dash: '虚线', bg: '背景：{name}', dots: '点阵', grid: '方格', lines: '横线', plain: '无', finger: '用手指绘画',
    undo: '撤销', redo: '重做', zoomIn: '放大', zoomOut: '缩小', zoomReset: '缩放至 100%', fit: '显示全部', del: '删除', dup: '复制一份', front: '置于顶层', back: '置于底层', image: '复制为图片',
    copied: '已复制为图片，可粘贴到页面或其他应用。', copyFail: '浏览器不允许复制。', full: '此画布已满，请在新画布上继续。', used: '已用 {n}%', saveFail: '绘图未能保存：{why}', newer: '由更新版本的画布创建。请更新插件后再编辑。',
  },
  es: {
    page: 'Lienzo', block: 'Dibujo', kw: 'escritura a mano dibujar lápiz diagrama pizarra', snap: 'Dibujo ({n} elementos)', empty: 'Escribe, dibuja o añade una forma', emptyView: 'Lienzo vacío',
    select: 'Seleccionar', lasso: 'Lazo', hand: 'Mover el lienzo', pen: 'Bolígrafo', highlighter: 'Marcador', eraser: 'Borrador', rect: 'Rectángulo', ellipse: 'Elipse', diamond: 'Rombo', arrow: 'Flecha', line: 'Línea', text: 'Texto', note: 'Nota adhesiva',
    color: 'Color {n}', size: 'Grosor {n}', fill: 'Relleno', dash: 'Línea discontinua', bg: 'Fondo: {name}', dots: 'puntos', grid: 'cuadrícula', lines: 'líneas', plain: 'liso', finger: 'Dibujar con el dedo',
    undo: 'Deshacer', redo: 'Rehacer', zoomIn: 'Acercar', zoomOut: 'Alejar', zoomReset: 'Ver al 100 %', fit: 'Mostrar todo', del: 'Eliminar', dup: 'Duplicar', front: 'Traer al frente', back: 'Enviar al fondo', image: 'Copiar como imagen',
    copied: 'Copiado como imagen. Pégalo en una página o en otra aplicación.', copyFail: 'El navegador no permitió copiar.', full: 'Este lienzo está lleno. Continúa en un lienzo nuevo.', used: '{n} % usado', saveFail: 'No se guardó el dibujo: {why}', newer: 'Creado con una versión más nueva de Lienzo. Actualiza el plugin para editarlo.',
  },
  fr: {
    page: 'Canevas', block: 'Dessin', kw: 'écriture manuscrite dessiner stylo diagramme tableau blanc', snap: 'Dessin ({n} éléments)', empty: 'Écrivez, dessinez ou ajoutez une forme', emptyView: 'Canevas vide',
    select: 'Sélectionner', lasso: 'Lasso', hand: 'Déplacer le canevas', pen: 'Stylo', highlighter: 'Surligneur', eraser: 'Gomme', rect: 'Rectangle', ellipse: 'Ellipse', diamond: 'Losange', arrow: 'Flèche', line: 'Ligne', text: 'Texte', note: 'Note adhésive',
    color: 'Couleur {n}', size: 'Épaisseur {n}', fill: 'Remplissage', dash: 'Pointillés', bg: 'Fond : {name}', dots: 'points', grid: 'quadrillage', lines: 'lignes', plain: 'uni', finger: 'Dessiner avec le doigt',
    undo: 'Annuler', redo: 'Rétablir', zoomIn: 'Zoom avant', zoomOut: 'Zoom arrière', zoomReset: 'Afficher à 100 %', fit: 'Tout afficher', del: 'Supprimer', dup: 'Dupliquer', front: 'Mettre au premier plan', back: 'Mettre à l’arrière-plan', image: 'Copier comme image',
    copied: 'Copié comme image. Collez-la dans une page ou une autre application.', copyFail: 'Le navigateur n’a pas autorisé la copie.', full: 'Ce canevas est plein. Continuez sur un nouveau canevas.', used: '{n} % utilisé', saveFail: 'Le dessin n’a pas été enregistré : {why}', newer: 'Créé avec une version plus récente de Canevas. Mettez le plugin à jour pour le modifier.',
  },
})
