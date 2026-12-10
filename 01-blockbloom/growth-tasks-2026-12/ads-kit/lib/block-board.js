/* Block Bloom board renderer for the ad kit.
 *
 * Follows the game's default look (Classic skin, Aurora direction): a plum board panel, rounded empty
 * cells, and blocks drawn the way the game draws them (soft drop shadow, darker base, a vertical face
 * gradient and a white gloss band). Colours are the Classic skin's six block colours.
 * A ghost (the game's placement preview) is drawn at reduced opacity.
 */
(function (root) {
  "use strict";

  var COLORS = ["#7C5CFF", "#2BD9C6", "#FF5C8A", "#FFC44D", "#59C2FF", "#36D399"];
  var BOARD_BG = "#1B1030", EMPTY = "#3A2463";

  function mix(hex, to, t) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    var r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
    var g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
    var bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  }

  var uid = 0;
  /** One block in a cell-sized square at (x, y). */
  function block(x, y, cell, colorIdx, alpha) {
    var c = COLORS[colorIdx % COLORS.length], inset = cell * 0.05, s = cell - inset * 2, r = 0.22 * s;
    var id = "f" + (uid++), gl = "g" + (uid++);
    var X = x + inset, Y = y + inset, a = alpha == null ? 1 : alpha;
    return '<g opacity="' + a + '"><defs>' +
      '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(c, "#FFFFFF", 0.24) + '"/><stop offset="1" stop-color="' + mix(c, "#000000", 0.10) + '"/></linearGradient>' +
      '<linearGradient id="' + gl + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0.10"/></linearGradient></defs>' +
      '<rect x="' + X + '" y="' + (Y + 0.10 * s) + '" width="' + s + '" height="' + (0.94 * s) + '" rx="' + r + '" fill="#000" fill-opacity="0.35"/>' +
      '<rect x="' + X + '" y="' + (Y + 0.08 * s) + '" width="' + s + '" height="' + (0.92 * s) + '" rx="' + r + '" fill="' + mix(c, "#000000", 0.38) + '"/>' +
      '<rect x="' + X + '" y="' + Y + '" width="' + s + '" height="' + (0.88 * s) + '" rx="' + r + '" fill="url(#' + id + ')"/>' +
      '<rect x="' + (X + 0.10 * s) + '" y="' + (Y + 0.05 * s) + '" width="' + (0.80 * s) + '" height="' + (0.26 * s) + '" rx="' + (r * 0.7) + '" fill="url(#' + gl + ')"/></g>';
  }

  /**
   * SVG for an 8x8 board.
   * grid   array of 8 strings, one per row; "." empty, "0".."5" a block colour, "a".."f" a ghost of colour 0..5
   * cell   cell pitch in px
   */
  function svg(grid, cell) {
    var pad = cell * 0.24, W = cell * 8 + pad * 2, s = "";
    s += '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + W + '" viewBox="0 0 ' + W + " " + W + '">';
    s += '<rect width="' + W + '" height="' + W + '" rx="' + (cell * 0.42) + '" fill="' + BOARD_BG + '"/>';
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      var x = pad + c * cell, y = pad + r * cell, g = 0.06 * cell;
      s += '<rect x="' + (x + g) + '" y="' + (y + g) + '" width="' + (cell - 2 * g) + '" height="' + (cell - 2 * g) + '" rx="' + (cell * 0.17) + '" fill="' + EMPTY + '"/>';
    }
    var flashRows = {};
    for (r = 0; r < 8; r++) for (c = 0; c < 8; c++) {
      var ch = grid[r][c];
      if (ch === ".") continue;
      var code = ch.charCodeAt(0);
      if (code >= 48 && code <= 53) s += block(pad + c * cell, pad + r * cell, cell, code - 48, 1);
      else if (code >= 65 && code <= 70) { // "A".."F": a block in a line that is clearing (the game's white flash)
        s += block(pad + c * cell, pad + r * cell, cell, code - 65, 1);
        s += '<rect x="' + (pad + c * cell + 0.06 * cell) + '" y="' + (pad + r * cell + 0.06 * cell) + '" width="' + 0.88 * cell + '" height="' + 0.88 * cell +
          '" rx="' + 0.18 * cell + '" fill="#fff" fill-opacity="0.78"/>';
        flashRows[r] = 1;
      } else s += block(pad + c * cell, pad + r * cell, cell, code - 97, 0.45);
    }
    // Particles in the block colours burst from a clearing line, as the game's particle overlay does.
    Object.keys(flashRows).forEach(function (rk) {
      var rr = +rk, seed = 17 + rr * 31;
      function rn() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
      for (var i = 0; i < 34; i++) {
        var px = pad + rn() * 8 * cell, py = pad + (rr + 0.5) * cell + (rn() - 0.5) * cell * 2.6;
        var sz = cell * (0.07 + rn() * 0.11), col = COLORS[Math.floor(rn() * COLORS.length)];
        s += '<rect x="' + px.toFixed(1) + '" y="' + py.toFixed(1) + '" width="' + sz.toFixed(1) + '" height="' + sz.toFixed(1) + '" rx="' + (sz * 0.25).toFixed(1) +
          '" fill="' + col + '" opacity="' + (0.55 + rn() * 0.45).toFixed(2) + '" transform="rotate(' + Math.round(rn() * 90) + " " + (px + sz / 2).toFixed(1) + " " + (py + sz / 2).toFixed(1) + ')"/>';
      }
      s += '<rect x="' + pad + '" y="' + (pad + rr * cell - cell * 0.1) + '" width="' + 8 * cell + '" height="' + cell * 1.2 + '" rx="' + cell * 0.3 + '" fill="#fff" opacity="0.10"/>';
    });
    return s + "</svg>";
  }

  /** A loose piece (no board), cells given as [col,row] pairs. */
  function piece(cells, cell, colorIdx) {
    var mc = 0, mr = 0;
    cells.forEach(function (q) { mc = Math.max(mc, q[0]); mr = Math.max(mr, q[1]); });
    var W = (mc + 1) * cell, H = (mr + 1) * cell, s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">';
    cells.forEach(function (q) { s += block(q[0] * cell, q[1] * cell, cell, colorIdx, 1); });
    return s + "</svg>";
  }

  var api = { svg: svg, piece: piece, COLORS: COLORS, size: function (cell) { return cell * 8 + cell * 0.48; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BlockBoard = api;
})(this);
