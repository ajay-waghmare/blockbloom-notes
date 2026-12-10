/* Arrow Bloom board renderer for the ad kit.
 *
 * The board is Level 41 (Lagoon, 1 of 20), transcribed cell by cell from a real store capture
 * (8 columns x 11 rows, 13 arrows). The drawing follows the game's own painter: ink lines with butt
 * ends and sharp corners, a solid triangular head, grey dots on empty cells, and the rim garden
 * (one five-petal blossom just outside the edge where an arrow left; several exits through one
 * point make one bigger flower). Petal colours alternate along an edge, as in the game.
 *
 * Works in the browser (window.ArrowBoard) and in Node (module.exports) so the solver can be checked.
 */
(function (root) {
  "use strict";

  var COLS = 8, ROWS = 11;
  // Paths run tail -> head as [col, row]; the head points along the last step.
  var ARROWS = [
    { id: 1, p: [[0, 0], [1, 0], [1, 1], [0, 1]] },
    { id: 2, p: [[2, 0], [2, 1], [3, 1], [3, 0], [4, 0]] },
    { id: 3, p: [[3, 2], [4, 2], [5, 2], [5, 1], [4, 1]] },
    { id: 4, p: [[0, 2], [1, 2], [2, 2]] },
    { id: 5, p: [[3, 3], [2, 3], [1, 3], [0, 3], [0, 4], [1, 4]] },
    { id: 6, p: [[5, 3], [5, 4], [4, 4], [4, 5]] },
    { id: 7, p: [[2, 5], [1, 5], [0, 5], [0, 6]] },
    { id: 8, p: [[1, 6], [1, 7], [0, 7], [0, 8]] },
    { id: 9, p: [[2, 6], [2, 7], [2, 8]] },
    { id: 10, p: [[5, 8], [5, 7], [4, 7], [3, 7]] },
    { id: 11, p: [[7, 8], [6, 8], [6, 7], [7, 7], [7, 6]] },
    { id: 12, p: [[1, 8], [1, 9], [1, 10], [2, 10]] },
    { id: 13, p: [[7, 10], [6, 10], [6, 9]] },
  ];

  // Garden palettes from the app (background top, bottom, accent, rim petals).
  var GARDENS = {
    LAGOON: { top: "#E2EEFD", bottom: "#FAFCFF", accent: "#2563EB", petals: ["#5B9BFF", "#5CE1E6"] },
    MEADOW: { top: "#E6F4E9", bottom: "#FAFDFB", accent: "#237A4B", petals: ["#3DBE7A", "#FF8FB1"] },
    SAKURA: { top: "#FDE8EF", bottom: "#FFFBFD", accent: "#B52B65", petals: ["#FF8FB1", "#FF6B9E"] },
    DAILY: { top: "#FCE6EF", bottom: "#FFFBFD", accent: "#C23468", petals: ["#FF8FB1", "#FF5C93"] },
  };
  var INK = "#1D2A4D", DOT = "#C5CBD8", GOLD = "#FFC94D";
  var DIRS = { RIGHT: [1, 0, 0], DOWN: [0, 1, 1], LEFT: [-1, 0, 2], UP: [0, -1, 3] };

  function dirOf(a) {
    var n = a.p.length, h = a.p[n - 1], b = a.p[n - 2];
    var dx = h[0] - b[0], dy = h[1] - b[1];
    if (dx === 1) return "RIGHT";
    if (dx === -1) return "LEFT";
    if (dy === 1) return "DOWN";
    return "UP";
  }

  /** Cells straight ahead of the head to the edge. */
  function ray(a) {
    var d = DIRS[dirOf(a)], h = a.p[a.p.length - 1], out = [];
    var c = h[0] + d[0], r = h[1] + d[1];
    while (c >= 0 && c < COLS && r >= 0 && r < ROWS) { out.push([c, r]); c += d[0]; r += d[1]; }
    return out;
  }

  /** True when nothing on the board stands in front of the head. */
  function canLeave(a, onBoard) {
    var occ = {};
    onBoard.forEach(function (b) { b.p.forEach(function (q) { occ[q[0] + "," + q[1]] = b.id; }); });
    return ray(a).every(function (q) { return !occ[q[0] + "," + q[1]]; });
  }

  /** A legal clearing order (greedy, lowest id first); throws if the board cannot be cleared. */
  function solve() {
    var left = ARROWS.slice(), order = [];
    while (left.length) {
      var next = left.filter(function (a) { return canLeave(a, left); })[0];
      if (!next) throw new Error("stuck after " + order.join(","));
      order.push(next.id);
      left = left.filter(function (a) { return a !== next; });
    }
    return order;
  }

  /** Rim flowers for the escaped arrows, grouped by exit point as the game does. */
  function rimFlowers(escaped) {
    var groups = {}, keys = [];
    escaped.slice().sort(function (x, y) { return x.id - y.id; }).forEach(function (a) {
      var dn = dirOf(a), h = a.p[a.p.length - 1];
      var lane = dn === "LEFT" || dn === "RIGHT" ? h[1] : h[0];
      var k = DIRS[dn][2] * 1000000 + lane;
      if (!groups[k]) { groups[k] = []; keys.push(k); }
      groups[k].push(a);
    });
    return keys.map(function (k) {
      var m = groups[k], a = m[0], dn = dirOf(a), d = DIRS[dn], h = a.p[a.p.length - 1];
      var ex = dn === "RIGHT" ? COLS : dn === "LEFT" ? 0 : h[0] + 0.5;
      var ey = dn === "DOWN" ? ROWS : dn === "UP" ? 0 : h[1] + 0.5;
      var lane = dn === "LEFT" || dn === "RIGHT" ? h[1] : h[0];
      return {
        gx: ex + d[0] * 0.12, gy: ey + d[1] * 0.12, count: m.length,
        col: h[0], row: h[1], alt: (lane + d[2]) % 2,
      };
    });
  }

  /** The game's flat blossom: five round petals, a hairline edge, a gold core and a white heart. */
  function bloomSvg(cx, cy, r, rotDeg, petal) {
    var pr = r * 0.46, pc = r * 0.5, s = "", edge = Math.max(1, r * 0.045);
    var g = '<g transform="translate(' + cx.toFixed(2) + " " + cy.toFixed(2) + ") rotate(" + rotDeg + ')">';
    for (var pass = 0; pass < 3; pass++) {
      for (var i = 0; i < 5; i++) {
        var t = (i * 72) * Math.PI / 180, x = Math.sin(t) * pc, y = -Math.cos(t) * pc;
        if (pass === 0) s += '<circle cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="' + pr.toFixed(2) + '" fill="' + petal + '"/>';
        if (pass === 1) s += '<circle cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="' + pr.toFixed(2) + '" fill="none" stroke="' + INK + '" stroke-opacity="0.30" stroke-width="' + edge.toFixed(2) + '"/>';
        if (pass === 2) s += '<circle cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="' + (pr - edge).toFixed(2) + '" fill="' + petal + '"/>';
      }
    }
    s += "</g>";
    s += '<circle cx="' + cx.toFixed(2) + '" cy="' + cy.toFixed(2) + '" r="' + (r * 0.30).toFixed(2) + '" fill="' + GOLD + '"/>';
    s += '<circle cx="' + cx.toFixed(2) + '" cy="' + cy.toFixed(2) + '" r="' + (r * 0.14).toFixed(2) + '" fill="#fff" fill-opacity="0.9"/>';
    return g + s;
  }

  /**
   * SVG for the board.
   * opts.cell     cell size in px
   * opts.escaped  ids of arrows that have left (drawn as rim flowers)
   * opts.garden   key of GARDENS (default LAGOON)
   * opts.panel    draw the garden gradient panel behind the board (default true)
   * opts.highlight id of an arrow to draw in the accent colour (a hint glow), optional
   */
  function svg(opts) {
    opts = opts || {};
    var cell = opts.cell || 60, gd = GARDENS[opts.garden || "LAGOON"], rim = 0.5;
    var esc = opts.escaped || [];
    var W = (COLS + rim * 2) * cell, H = (ROWS + rim * 2) * cell;
    var ox = rim * cell, oy = rim * cell, sw = cell * 0.105, hl = sw * 2.3, hw = sw * 1.4;
    var on = ARROWS.filter(function (a) { return esc.indexOf(a.id) < 0; });
    var gone = ARROWS.filter(function (a) { return esc.indexOf(a.id) >= 0; });
    var occ = {};
    on.forEach(function (a) { a.p.forEach(function (q) { occ[q[0] + "," + q[1]] = 1; }); });
    function X(c) { return ox + (c + 0.5) * cell; }
    function Y(r) { return oy + (r + 0.5) * cell; }
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">';
    if (opts.panel !== false) {
      var gid = "bg" + Math.round(cell * 100);
      s += '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + gd.top + '"/><stop offset="1" stop-color="' + gd.bottom + '"/></linearGradient></defs>';
      s += '<rect width="' + W + '" height="' + H + '" rx="' + (cell * 0.5) + '" fill="url(#' + gid + ')"/>';
    }
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      if (!occ[c + "," + r]) s += '<circle cx="' + X(c).toFixed(1) + '" cy="' + Y(r).toFixed(1) + '" r="' + (cell * 0.055).toFixed(2) + '" fill="' + DOT + '"/>';
    }
    on.forEach(function (a) {
      var col = a.id === opts.highlight ? gd.accent : INK;
      var n = a.p.length, h = a.p[n - 1], d = DIRS[dirOf(a)], t0 = a.p[0], t1 = a.p[1];
      var tx = t0[0] - t1[0], ty = t0[1] - t1[1];
      var pts = [[X(t0[0]) + tx * 0.16 * cell, Y(t0[1]) + ty * 0.16 * cell]];
      for (var i = 1; i < n; i++) pts.push([X(a.p[i][0]), Y(a.p[i][1])]);
      var hx = X(h[0]), hy = Y(h[1]);
      pts[pts.length - 1] = [hx + d[0] * 1, hy + d[1] * 1];
      if (a.id === opts.highlight) {
        s += '<polyline points="' + pts.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") +
          '" fill="none" stroke="' + gd.accent + '" stroke-opacity="0.16" stroke-width="' + (sw * 3.6).toFixed(2) + '" stroke-linejoin="round" stroke-linecap="round"/>';
      }
      s += '<polyline points="' + pts.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") +
        '" fill="none" stroke="' + col + '" stroke-width="' + sw.toFixed(2) + '" stroke-linejoin="miter" stroke-miterlimit="4" stroke-linecap="butt"/>';
      var px = -d[1], py = d[0];
      s += '<polygon points="' + [
        [hx + d[0] * hl, hy + d[1] * hl], [hx + px * hw, hy + py * hw], [hx - px * hw, hy - py * hw],
      ].map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") + '" fill="' + col + '"/>';
    });
    rimFlowers(gone).forEach(function (f) {
      var sc = f.count <= 1 ? 1 : f.count === 2 ? 1.15 : 1.25;
      var rot = ((f.col * 29 + f.row * 47) % 72 + 72) % 72;
      s += bloomSvg(ox + f.gx * cell, oy + f.gy * cell, 0.30 * cell * sc, rot, gd.petals[f.alt % 2]);
    });
    return s + "</svg>";
  }

  var api = { COLS: COLS, ROWS: ROWS, ARROWS: ARROWS, GARDENS: GARDENS, solve: solve, svg: svg, bloomSvg: bloomSvg,
    rimFlowers: rimFlowers, size: function (cell) { return [(COLS + 1) * cell, (ROWS + 1) * cell]; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ArrowBoard = api;
})(this);
