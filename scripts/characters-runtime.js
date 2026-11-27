/* Shared native-SVG characters. No fetch, external <use>, fonts, or dependencies. */
(function (global) {
  'use strict';
  var MODELS = /* CHARACTER_MODELS */{};
  var SVG_NS = 'http://www.w3.org/2000/svg';
  function path(d, color, width) {
    return '<path d="' + d + '" ' + (width ? 'fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"' : 'fill="' + color + '"') + '/>';
  }
  function ellipse(x, y, rx, ry, color) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + color + '"/>';
  }
  function ears(who, style, back) {
    if (who !== 'judy' || style === 'up') {
      if (!back) return MODELS[who].ears;
      var holder = document.createElementNS(SVG_NS, 'g');
      holder.innerHTML = MODELS[who].ears;
      Array.prototype.forEach.call(holder.querySelectorAll('[data-ear-inner]'), function (inner) { inner.remove(); });
      return holder.innerHTML;
    }
    var outer, pink;
    if (style === 'wind') {
      outer = path('M54 88 C48 74 39 38 44 22 C47 11 55 14 59 25 C65 42 68 68 67 87Z', '#A6ABBB') + path('M80 87 C80 64 88 39 105 34 C117 32 120 40 112 46 C99 54 96 76 92 90Z', '#A6ABBB');
      pink = path('M55 78 C51 66 46 36 49 28 C51 24 54 31 56 40 C59 54 61 68 60 79Z', '#E9BCCF') + path('M86 80 C87 61 95 44 108 40 Q113 41 106 46 C96 55 92 72 90 82Z', '#E9BCCF');
    } else {
      outer = path('M55 86 C39 79 28 91 27 117 C26 134 38 142 42 127 C44 112 47 100 61 99Z', '#A6ABBB') + path('M88 85 C108 80 120 95 120 118 C121 133 111 140 106 128 C102 114 102 100 86 99Z', '#A6ABBB');
      pink = path('M44 92 C35 96 34 110 33 122 Q35 129 38 119 C39 106 44 99 49 96Z', '#E9BCCF') + path('M100 93 C111 99 113 111 113 124 Q109 128 108 118 C106 108 104 102 98 98Z', '#E9BCCF');
    }
    return outer + (back ? '' : pink);
  }
  function face(who, expression, look) {
    var m = MODELS[who], j = who === 'judy';
    var eye = m.eyes, pupil = m.pupils, brow = m.brows, mouth = m.mouth;
    var line = j ? '#656C7F' : '#6D4937';
    if (expression === 'sleepy' || expression === 'laugh') {
      eye = path(j ? 'M54 105 Q61 112 68 105 M82 104 Q89 111 96 104' : 'M57 99 Q65 106 74 99 M89 98 Q98 105 107 98', j ? '#656C7F' : '#9C4E2E', 2.5);
      pupil = '';
      brow = '';
      if (expression === 'laugh') mouth = path(j ? 'M66 123 Q76 127 86 122 C85 138 68 139 66 123Z' : 'M70 120 Q83 127 97 117 C95 137 74 139 70 120Z', line);
      else mouth = path(j ? 'M70 127 Q76 130 82 126' : 'M74 123 Q83 127 92 121', line, 2);
    } else if (expression === 'sad' || expression === 'worried') {
      brow = path(j ? 'M54 94 Q61 93 68 88 M82 88 Q89 93 96 93' : 'M57 86 Q65 86 72 81 M92 81 Q100 85 108 85', j ? '#6A7080' : '#A85230', 2.4);
      mouth = path(j ? 'M69 129 Q76 124 83 129' : 'M73 126 Q83 122 93 126', line, 2.2);
      if (expression === 'sad') eye += path(j ? 'M51 94 H71 V100 Q61 98 51 103Z M79 93 H99 V99 Q89 97 79 102Z' : 'M54 92 H77 V97 H54Z M86 91 H110 V96 H86Z', j ? '#A6ABBB' : '#DB6E38');
    } else if (expression === 'surprised') {
      mouth = ellipse(j ? 76 : 83, j ? 127 : 123, 4.5, 5.5, line);
      brow = path(j ? 'M54 90 Q61 86 68 89 M82 89 Q89 85 96 88' : 'M57 83 Q65 77 73 81 M91 82 Q99 76 107 80', j ? '#6A7080' : '#A85230', 2.4);
      if (!j) eye = ellipse(65, 98, 8.5, 9, '#6E9E55') + ellipse(98, 97, 8.5, 9, '#6E9E55');
    } else if (expression === 'neutral') {
      mouth = path(j ? 'M70 127 Q76 128 82 126' : 'M75 123 Q83 125 91 122', line, 2.2);
    } else if (expression === 'stern') {
      brow = path(j ? 'M54 89 L68 95 M82 95 L96 89' : 'M57 82 L73 90 M91 90 L108 82', j ? '#6A7080' : '#A85230', 2.6);
      mouth = path(j ? 'M69 128 Q76 125 83 128' : 'M73 125 Q83 122 93 125', line, 2.3);
    }
    var gaze = look === 'left' ? '-3 0' : look === 'right' ? '1.5 0' : look === 'down' ? '0 2.5' : '0 0';
    return m.muzzle + eye + '<g transform="translate(' + gaze + ')">' + pupil + '</g>' + brow + m.nose + mouth;
  }
  function legs(who, pose) {
    var j = who === 'judy', pants = j ? '#2B3556' : '#3E4A6B', shoe = j ? '#252E4B' : '#4A3226';
    if (pose === 'sit' || pose === 'sleep') {
      return path(j ? 'M50 180 Q39 184 41 197 L59 206 L71 193 L78 181Z M80 182 L83 199 L99 207 L111 197 Q108 185 99 181Z' : 'M55 178 Q42 181 43 195 L61 205 L78 191 L84 180Z M85 180 L90 198 L109 205 L122 195 Q116 182 108 178Z', pants) + ellipse(j ? 54 : 58, 207, 15, 6, shoe) + ellipse(j ? 99 : 110, 207, 15, 6, shoe);
    }
    if (pose === 'walk') {
      return path(j ? 'M51 182 L45 201 L64 205 L75 185Z M80 183 L88 201 L105 197 L96 179Z' : 'M56 180 L47 200 L66 205 L83 183Z M86 182 L99 202 L116 197 L106 178Z', pants) + ellipse(j ? 52 : 55, 207, 17, 6, shoe) + '<g transform="rotate(-14 105 201)">' + ellipse(j ? 101 : 112, 201, 15, 6, shoe) + '</g>';
    }
    return MODELS[who].legs;
  }
  function markup(options) {
    var o = options || {}, who = o.character;
    if (!MODELS[who]) return '';
    var m = MODELS[who], view = o.view || 'front', back = view === 'back' || view === 'silhouette';
    var pose = o.pose || 'stand', part = o.part || 'full';
    var expression = o.expression || (pose === 'sleep' ? 'sleepy' : 'smile');
    var s = '', body = part !== 'head', head = part !== 'body';
    if (body) {
      if (o.shadow === 'true') s += m.shadow;
      if (o.tail !== 'hidden' && o.tail !== 'wrap') s += m.tail;
      s += legs(who, pose) + m.body;
      if (o.hands !== 'hidden') s += m.arms;
      s += back ? (who === 'judy' ? path('M59 136 Q75 144 92 136 L91 140 Q75 147 60 140Z', '#B8C6E4') : path('M65 132 Q84 141 102 132 L99 140 Q83 146 67 140Z', '#98A873')) : m.clothes;
      if (o.tail === 'wrap' && who === 'nick') s += path('M117 175 C115 199 73 211 24 197 C17 191 19 184 29 182 C63 191 90 187 108 170Z', '#DB6E38') + path('M29 182 Q39 186 49 187 L43 201 Q31 201 24 197 C17 191 19 184 29 182Z', '#F2E3C8');
    }
    if (head) s += ears(who, o.ears || 'up', back) + m.head + (back ? '' : face(who, expression, o.look));
    if (view === 'silhouette') {
      var color = /^#[0-9a-f]{3,8}$/i.test(o.silhouette || '') ? o.silhouette : '#5A5470';
      s = s.replace(/(fill|stroke)="#[0-9a-f]+"/gi, '$1="' + color + '"');
    }
    return '<g data-character-art="' + who + '" fill="none">' + s + '</g>';
  }
  function render(root) {
    root = root || document;
    var nodes = Array.prototype.slice.call(root.querySelectorAll('[data-character]'));
    if (root.matches && root.matches('[data-character]')) nodes.unshift(root);
    nodes.forEach(function (node) {
      if (node.getAttribute('data-character-rendered') === 'true') return;
      var o = {};
      ['character', 'expression', 'pose', 'view', 'ears', 'look', 'part', 'hands', 'tail', 'shadow', 'silhouette'].forEach(function (key) { o[key] = node.getAttribute('data-' + key); });
      var s = markup(o);
      if (!s) return;
      var holder = document.createElementNS(SVG_NS, 'g');
      holder.innerHTML = s;
      node.insertBefore(holder.firstElementChild, node.firstChild);
      node.setAttribute('data-character-rendered', 'true');
    });
  }
  global.ZCharacters = { render: render, markup: markup };
  render();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { render(); });
})(window);
