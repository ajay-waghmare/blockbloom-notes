/* Bloom ad kit: builds one creative from AdKit.render({ game, concept, w, h }).
 * All copy lives in COPY below; all colours come from the games' own palettes.
 * Needs: assets/config.js, lib/arrow-board.js, lib/block-board.js, lib/base.css.
 */
(function () {
  "use strict";
  var CFG = window.ADKIT_CONFIG || {};

  // ---------- copy (on-image headline: 6 words or fewer) ----------
  var COPY = {
    arrow: {
      name: "Arrow Bloom", sub: "Play free",
      a: ["Every escape", "blooms."], b: ["Can you find", "the order?"], c: ["No timer.", "Plays offline."],
      praise: "Awesome!",
    },
    block: {
      name: "Block Bloom", sub: "Play free",
      a: ["Drop. Clear.", "Bloom."], b: ["Where would", "you place it?"], c: ["No timer.", "No Wi-Fi needed."],
    },
  };

  // ---------- palettes ----------
  var A = { ink: "#1D2A4D", lagoonTop: "#E2EEFD", lagoonBot: "#FAFCFF", accent: "#2563EB", meadowTop: "#E6F4E9",
    meadowBot: "#FAFDFB", meadow: "#237A4B", petal: "#FF8FB1", gold: "#FFC94D", rose: "#C23468" };
  var K = { top: "#2E1B4D", bot: "#150D24", teal: "#2BD9C6", violet: "#7C5CFF", soft: "#C9BCF2", pink: "#FF5C8A", yellow: "#FFC44D" };

  // ---------- helpers ----------
  function rnd(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function box(x, y, w, h, inner, style) {
    return '<div class="abs" style="left:' + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;" + (style || "") + '">' + inner + "</div>";
  }
  function hit(x, y, avoid) { return (avoid || []).some(function (r) { return x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]; }); }

  /** Drifting petals, as on the game's celebration screens. avoid: rects [x,y,w,h] kept clear. */
  function petals(w, h, n, colors, seed, size, avoid) {
    var r = rnd(seed), s = "", tries = 0;
    while (n > 0 && tries++ < 400) {
      var x = r() * w, y = r() * h;
      if (hit(x, y, avoid)) continue;
      var sz = size * (0.6 + r() * 0.8), rot = Math.round(r() * 180), c = colors[Math.floor(r() * colors.length)];
      s += '<div class="abs" style="left:' + x.toFixed(0) + "px;top:" + y.toFixed(0) + "px;width:" + (sz * 0.62).toFixed(1) + "px;height:" + sz.toFixed(1) +
        "px;background:" + c + ";border-radius:50% 50% 50% 50% / 62% 62% 38% 38%;transform:rotate(" + rot + 'deg);opacity:0.85"></div>';
      n--;
    }
    return s;
  }

  /** Small sparkle squares for Block Bloom backgrounds. */
  function confetti(w, h, n, seed, size, avoid) {
    var r = rnd(seed), s = "", tries = 0, cols = ["#7C5CFF", "#2BD9C6", "#FF5C8A", "#FFC44D", "#59C2FF"];
    while (n > 0 && tries++ < 400) {
      var x = r() * w, y = r() * h;
      if (hit(x, y, avoid)) continue;
      var sz = size * (0.5 + r()), c = cols[Math.floor(r() * cols.length)];
      s += '<div class="abs" style="left:' + x.toFixed(0) + "px;top:" + y.toFixed(0) + "px;width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) +
        "px;background:" + c + ";border-radius:" + (sz * 0.25).toFixed(1) + "px;transform:rotate(" + Math.round(r() * 40 - 20) + "deg);opacity:" + (0.35 + r() * 0.35).toFixed(2) + '"></div>';
      n--;
    }
    return s;
  }

  function glow(cx, cy, r, color, alpha) {
    return '<div class="abs" style="left:' + (cx - r) + "px;top:" + (cy - r) + "px;width:" + 2 * r + "px;height:" + 2 * r +
      "px;border-radius:50%;background:radial-gradient(circle, " + color + " 0%, transparent 68%);opacity:" + alpha + '"></div>';
  }

  /** The Arrow Bloom praise word art: Nunito 900, orange gradient, white outline, deep rim, tilted -4deg. */
  function wordArt(text, fs) {
    var w = Math.round(text.length * fs * 0.66 + fs), h = Math.round(fs * 1.75), id = "wa" + fs;
    var t = 'x="' + w / 2 + '" y="' + (fs * 1.12) + '" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="' + fs + '"';
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" style="overflow:visible"><defs>' +
      '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0.15" stop-color="#FFC98A"/><stop offset="0.9" stop-color="#F25A2C"/></linearGradient></defs>' +
      '<g transform="rotate(-4 ' + w / 2 + " " + h / 2 + ')">' +
      "<text " + t + ' transform="translate(0 ' + (fs * 0.075).toFixed(1) + ')" fill="#B8400E" stroke="#B8400E" stroke-width="' + (fs * 0.19).toFixed(1) + '" stroke-linejoin="round">' + text + "</text>" +
      "<text " + t + ' fill="#fff" stroke="#fff" stroke-width="' + (fs * 0.17).toFixed(1) + '" stroke-linejoin="round">' + text + "</text>" +
      "<text " + t + ' fill="url(#' + id + ')">' + text + "</text></g></svg>";
  }

  function brand(game, iconPx, namePx, nameColor, subColor, opts) {
    opts = opts || {};
    var c = COPY[game], src = game === "arrow" ? CFG.arrowIcon : CFG.blockIcon;
    var sub = opts.sub === undefined ? c.sub : opts.sub;
    return '<div class="brand" style="gap:' + Math.round(iconPx * 0.26) + 'px">' +
      '<img src="' + src + '" style="width:' + iconPx + "px;height:" + iconPx + "px;border-radius:" + Math.round(iconPx * 0.23) +
      "px;box-shadow:0 " + Math.round(iconPx * 0.08) + "px " + Math.round(iconPx * 0.22) + 'px rgba(20,20,50,0.22)">' +
      '<div><div class="name" style="font-size:' + namePx + "px;color:" + nameColor + '">' + c.name + "</div>" +
      (sub ? '<div class="sub" style="font-size:' + Math.round(namePx * 0.62) + "px;color:" + subColor + ";margin-top:" + Math.round(namePx * 0.14) + 'px">' + sub + "</div>" : "") +
      "</div></div>";
  }

  function headline(lines, px, color, accent, align, accentLine) {
    var al = accentLine === undefined ? lines.length - 1 : accentLine;
    return '<div class="hl" style="font-size:' + px + "px;color:" + color + ";text-align:" + (align || "left") + '">' +
      lines.map(function (l, i) { return '<div style="' + (i === al && accent ? "color:" + accent : "") + '">' + l + "</div>"; }).join("") + "</div>";
  }

  /** A headline whose lines each start with a round icon badge (no timer / offline). */
  function benefitLines(lines, icons, px, color, badgeBg, badgeFg) {
    var b = Math.round(px * 1.05);
    return '<div class="hl" style="font-size:' + px + "px;color:" + color + '">' + lines.map(function (l, i) {
      return '<div style="display:flex;align-items:center;gap:' + Math.round(px * 0.3) + "px;margin:" + Math.round(px * 0.14) + 'px 0">' +
        '<div class="center" style="flex:none;width:' + b + "px;height:" + b + "px;border-radius:50%;background:" + badgeBg + '">' + icon(icons[i], b * 0.6, badgeFg) + "</div>" +
        "<div>" + l + "</div></div>";
    }).join("") + "</div>";
  }

  function icon(kind, s, c) {
    var sw = 2.2;
    if (kind === "clock") {
      return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round">' +
        '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M4 4l16 16"/></svg>';
    }
    if (kind === "offline") {
      return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M2.5 9a14 14 0 0 1 4.2-2.6M10.5 5.6A14 14 0 0 1 21.5 9"/><path d="M5.5 12.5a9 9 0 0 1 3.4-2.1M14.6 10.7a9 9 0 0 1 3.9 1.8"/><path d="M8.8 15.8a4.5 4.5 0 0 1 6.4 0"/><circle cx="12" cy="19" r="0.9" fill="' + c + '"/><path d="M3 3l18 18"/></svg>';
    }
    return "";
  }

  function page(w, h, bg, inner) {
    document.body.style.width = w + "px";
    document.body.style.height = h + "px";
    document.body.innerHTML = '<div class="ad" style="width:' + w + "px;height:" + h + "px;background:" + bg + '">' + inner + "</div>";
  }

  // ---------- board helpers ----------
  var ARROW_STATES = {
    a: { escaped: [1, 2, 3, 4, 11, 13] },      // six arrows out (a legal order): the top rows are clear, blossoms on the rim
    b: { escaped: [] },                        // the full board, all 13 arrows
    c: { capture: true },                      // a real capture: Meadow, Level 20 (heart-shaped board)
  };
  /** Concept c: the board area of a real capture (Meadow, Level 20, a heart-shaped board), height bh. */
  var MEADOW_CROP = [20, 540, 1040, 1230];
  function arrowCaptureCard(bh) {
    var bw = Math.round(bh * MEADOW_CROP[2] / MEADOW_CROP[3]);
    var cap = capture(CFG.captures.arrowMeadow, MEADOW_CROP, bw, Math.round(bw * 0.06),
      "box-shadow:0 0 0 " + Math.round(bw * 0.014) + "px #fff, 0 " + Math.round(bw * 0.05) + "px " + Math.round(bw * 0.12) + "px rgba(29,42,77,0.16)");
    return cap;
  }
  /** The praise word art over the board's cleared top rows (rows 0-2 are empty in state a). */
  function praiseOnBoard(bx, by, cell, text) {
    var fs = Math.round(cell * 1.3), w = Math.round(text.length * fs * 0.66 + fs), h = Math.round(fs * 1.75);
    var cx = bx + cell * 4.5, cy = by + cell * 2.05;
    return box(Math.round(cx - w / 2), Math.round(cy - fs * 0.78), w, h, wordArt(text, fs));
  }
  function arrowBoard(state, cell, frame) {
    if (state.capture) return arrowCaptureCard(ArrowBoard.size(cell)[1]);
    var sz = ArrowBoard.size(cell);
    var svg = ArrowBoard.svg({ cell: cell, escaped: state.escaped, garden: "LAGOON" });
    var f = frame || "white";
    var deco = f === "white" ? "border-radius:" + cell * 0.5 + "px;box-shadow:0 0 0 " + Math.round(cell * 0.12) + "px #fff, 0 " + Math.round(cell * 0.5) + "px " + Math.round(cell * 1.2) + "px rgba(29,42,77,0.16)" :
      "border-radius:" + cell * 0.5 + "px;box-shadow:0 " + Math.round(cell * 0.5) + "px " + Math.round(cell * 1.3) + "px rgba(10,20,70,0.35)";
    return { w: sz[0], h: sz[1], html: '<div style="width:' + sz[0] + "px;height:" + sz[1] + "px;" + deco + '">' + svg + "</div>" };
  }

  var BLOCK_A = ["00......", "0...44..", "1..244.5", "11.2...5", "AABBCCCD", "0.552.33", "..55..13", "4441..1."];
  var BLOCK_B = ["00.1..44", "0..1.5.4", "22.15...", "2255..11", "3330..14", "3...0222", "44..0...", ".4.115.."];
  var BLOCK_PIECES = [{ cells: [[0, 0], [1, 0], [0, 1], [1, 1]], color: 3 }, { cells: [[0, 0], [0, 1], [1, 1]], color: 1 }, { cells: [[0, 0], [1, 0], [2, 0]], color: 0 }];

  /** Block board (concept a's grid has a line clearing: the game's white flash and particles). */
  function blockBoard(grid, cell) {
    var W = BlockBoard.size(cell), extra = "";
    return { w: W, h: W, html: '<div style="position:relative;width:' + W + "px;height:" + W + "px;border-radius:" + cell * 0.42 +
      "px;box-shadow:0 0 0 " + Math.max(2, Math.round(cell * 0.04)) + "px rgba(43,217,198,0.55), 0 0 " + cell * 0.8 + "px rgba(43,217,198,0.25), 0 " + cell * 0.4 + "px " + cell + 'px rgba(0,0,0,0.5)">' +
      BlockBoard.svg(grid, cell) + extra + "</div>" };
  }
  function pieces(cell, gap, vertical) {
    return '<div style="display:flex;' + (vertical ? "flex-direction:column;" : "") + "align-items:center;gap:" + gap + 'px">' +
      BLOCK_PIECES.map(function (p) { return '<div style="filter:drop-shadow(0 ' + cell * 0.18 + "px " + cell * 0.25 + 'px rgba(0,0,0,0.45))">' + BlockBoard.piece(p.cells, cell, p.color) + "</div>"; }).join("") + "</div>";
  }

  /** A crop of a real capture, scaled to width bw. crop = [x, y, w, h] in source pixels. */
  function capture(src, crop, bw, radius, style) {
    var k = bw / crop[2], bh = Math.round(crop[3] * k);
    return { w: bw, h: bh, html: '<div style="position:relative;overflow:hidden;width:' + bw + "px;height:" + bh + "px;border-radius:" + (radius || 0) + "px;" + (style || "") + '">' +
      '<img src="' + src + '" style="position:absolute;left:' + (-crop[0] * k) + "px;top:" + (-crop[1] * k) + "px;width:" + (1080 * k) + 'px"></div>' };
  }
  var HOME_CROP = [150, 268, 780, 800];

  function bgArrow(kind) {
    if (kind === "blue") return "linear-gradient(160deg, #3B7BF6 0%, #2563EB 45%, #1D4FCC 100%)";
    if (kind === "meadow") return "linear-gradient(170deg, " + A.meadowTop + " 0%, " + A.meadowBot + " 100%)";
    return "linear-gradient(170deg, " + A.lagoonTop + " 0%, " + A.lagoonBot + " 100%)";
  }
  var BG_BLOCK = "linear-gradient(170deg, " + K.top + " 0%, #22143B 55%, " + K.bot + " 100%)";

  // ---------- Google Ads image assets ----------
  function arrowAd(concept, w, h) {
    var c = COPY.arrow, st = ARROW_STATES[concept], L = w > h * 1.5, P = h > w;
    var blue = concept === "b", meadow = concept === "c";
    var fg = blue ? "#fff" : A.ink, acc = blue ? A.gold : concept === "c" ? A.meadow : A.accent, sub = blue ? "#D8E4FF" : "#4A5578";
    var bg = bgArrow(blue ? "blue" : meadow ? "meadow" : "lagoon");
    var petalCols = blue ? ["#FFC94D", "#FF8FB1", "#ffffff"] : ["#FF8FB1", "#FFC94D", "#5CE1E6"];
    var html = "", cell, b, bx, by;
    if (L) {
      cell = 43; b = arrowBoard(st, cell, blue ? "shadow" : "white"); bx = w - b.w - 78; by = Math.round((h - b.h) / 2);
      html += glow(bx + b.w / 2, h / 2, 420, blue ? "rgba(255,255,255,0.35)" : "#ffffff", 0.9);
      html += petals(w, h, 14, petalCols, 7 + concept.charCodeAt(0), 16, [[bx - 30, by - 30, b.w + 60, b.h + 60], [40, 110, 600, 300]]);
      html += box(bx, by, b.w, b.h, b.html);
      var hx = 72, hy = concept === "c" ? 120 : 150;
      html += box(hx, hy, 600, 260, concept === "c" ? benefitLines(c.c, ["clock", "offline"], 70, fg, "#fff", A.meadow) : headline(c[concept], 82, fg, acc));
      html += box(hx, h - 72 - 84, 560, 84, brand("arrow", 84, 36, fg, sub));
      if (concept === "a") html += praiseOnBoard(bx, by, cell, c.praise);
    } else {
      var top = P ? 96 : 76, hpx = P ? 116 : 104;
      cell = concept === "c" ? (P ? 66 : 50) : (P ? 74 : 56); b = arrowBoard(st, cell, blue ? "shadow" : "white");
      var brandH = P ? 96 : 84, brandY = h - (P ? 92 : 70) - brandH;
      var headH = concept === "c" ? (P ? 300 : 260) : hpx * 2 + 10;
      var avail = brandY - (top + headH);
      bx = Math.round((w - b.w) / 2); by = Math.round(top + headH + (avail - b.h) / 2);
      html += glow(w / 2, by + b.h / 2, b.h * 0.75, blue ? "rgba(255,255,255,0.3)" : "#ffffff", 0.9);
      html += petals(w, h, P ? 22 : 18, petalCols, 11 + concept.charCodeAt(0), P ? 22 : 20, [[bx - 40, by - 40, b.w + 80, b.h + 80], [100, top - 20, w - 200, headH + 20], [200, brandY - 20, 800, brandH + 40]]);
      html += box(bx, by, b.w, b.h, b.html);
      if (concept === "c") {
        html += box(0, top, w, headH, '<div class="center" style="height:100%">' + benefitLines(c.c, ["clock", "offline"], P ? 104 : 92, fg, "#fff", A.meadow) + "</div>");
      } else {
        html += box(0, top, w, headH, headline(c[concept], hpx, fg, acc, "center"));
      }
      html += box(0, brandY, w, brandH, '<div class="center">' + brand("arrow", brandH, P ? 42 : 38, fg, sub) + "</div>");
      if (concept === "a") html += praiseOnBoard(bx, by, cell, c.praise);
    }
    page(w, h, bg, html);
  }

  function blockAd(concept, w, h) {
    var c = COPY.block, L = w > h * 1.5, P = h > w, html = "", b, bx, by, cell;
    var fg = "#fff", acc = K.teal, sub = K.soft;
    if (L) {
      if (concept === "c") {
        b = capture(CFG.captures.blockHome, HOME_CROP, 456, 34, "box-shadow:0 0 0 2px rgba(255,255,255,0.08), 0 30px 70px rgba(0,0,0,0.5)");
      } else {
        cell = 60; b = blockBoard(concept === "a" ? BLOCK_A : BLOCK_B, cell);
      }
      bx = w - b.w - 72; by = Math.round((h - b.h) / 2);
      html += glow(bx + b.w / 2, h / 2, 380, "rgba(43,217,198,0.35)", 0.7) + glow(240, 140, 300, "rgba(124,92,255,0.45)", 0.6);
      html += confetti(w, h, 12, 31 + concept.charCodeAt(0), 18, [[bx - 30, by - 30, b.w + 60, b.h + 60], [40, 100, 620, 380]]);
      html += box(bx, by, b.w, b.h, b.html);
      var hy = concept === "b" ? 96 : 150;
      html += box(72, concept === "c" ? 150 : hy, 600, 260, concept === "c" ? benefitLines(c.c, ["clock", "offline"], 56, fg, "rgba(43,217,198,0.18)", K.teal) : headline(c[concept], 80, fg, acc));
      if (concept === "b") html += box(72, 300, 560, 120, '<div style="display:flex;align-items:center;height:100%">' + pieces(40, 46, false) + "</div>");
      html += box(72, h - 72 - 84, 560, 84, brand("block", 84, 36, fg, sub));
    } else {
      var top = P ? 96 : 76, hpx = P ? 116 : 104, brandH = P ? 96 : 84, brandY = h - (P ? 92 : 70) - brandH;
      var headH = concept === "c" ? (P ? 300 : 250) : hpx * 2 + 10;
      if (concept === "c") {
        b = capture(CFG.captures.blockHome, HOME_CROP, P ? 760 : 620, 44, "box-shadow:0 0 0 2px rgba(255,255,255,0.08), 0 40px 90px rgba(0,0,0,0.5)");
      } else {
        cell = concept === "b" ? (P ? 84 : 70) : (P ? 96 : 78); b = blockBoard(concept === "a" ? BLOCK_A : BLOCK_B, cell);
      }
      var avail = brandY - (top + headH);
      var piecesH = concept === "b" ? (P ? 170 : 0) : 0;
      bx = Math.round((w - b.w) / 2); by = Math.round(top + headH + (avail - piecesH - b.h) / 2);
      if (concept === "b" && !P) bx = 96;
      html += glow(w / 2, by + b.h / 2, b.h * 0.8, "rgba(43,217,198,0.30)", 0.75) + glow(w * 0.15, h * 0.1, 360, "rgba(124,92,255,0.45)", 0.6);
      html += confetti(w, h, P ? 20 : 16, 41 + concept.charCodeAt(0), 22, [[bx - 40, by - 40, b.w + 80, b.h + 80], [100, top - 20, w - 200, headH + 20], [200, brandY - 20, 800, brandH + 40]]);
      html += box(bx, by, b.w, b.h, b.html);
      if (concept === "c") html += box(0, top, w, headH, '<div class="center" style="height:100%">' + benefitLines(c.c, ["clock", "offline"], P ? 100 : 88, fg, "rgba(43,217,198,0.18)", K.teal) + "</div>");
      else html += box(0, top, w, headH, headline(c[concept], hpx, fg, acc, "center"));
      if (concept === "b") {
        if (P) html += box(0, by + b.h + 40, w, piecesH - 40, '<div class="center" style="height:100%">' + pieces(54, 80, false) + "</div>");
        else html += box(bx + b.w + 20, by, w - (bx + b.w + 20) - 40, b.h, '<div class="center" style="height:100%">' + pieces(52, 70, true) + "</div>");
      }
      html += box(0, brandY, w, brandH, '<div class="center">' + brand("block", brandH, P ? 42 : 38, fg, sub) + "</div>");
    }
    page(w, h, BG_BLOCK, html);
  }

  // ---------- cross-promo ----------
  var MAKERS_BLOCK = "From the makers of Block Bloom", MAKERS_ARROW = "From the makers of Arrow Bloom";

  function crossArrow(w, h) {
    var html = "";
    if (w === 320) { // AdMob 320x50 house ad
      html += petals(w, h, 5, ["#FF8FB1", "#FFC94D", "#5CE1E6"], 5, 7, [[0, 0, 250, 50]]);
      html += box(6, 5, 260, 40, brand("arrow", 40, 17, A.ink, "#4A5578", { sub: MAKERS_BLOCK }));
      html += box(268, 3, 44, 44, '<svg width="44" height="44">' + ArrowBoard.bloomSvg(22, 22, 17, 12, "#FF8FB1") + "</svg>");
      return page(w, h, bgArrow("lagoon"), html);
    }
    if (w === 300) { // AdMob 300x250 house ad
      var b = arrowBoard(ARROW_STATES.a, 16, "white");
      html += glow(80, 125, 150, "#fff", 0.9);
      html += box(18, Math.round((h - b.h) / 2), b.w, b.h, b.html);
      html += box(176, 26, 112, 64, '<img src="' + CFG.arrowIcon + '" style="width:64px;height:64px;border-radius:15px;box-shadow:0 5px 14px rgba(20,20,50,0.22)">');
      html += box(176, 102, 116, 140, '<div class="hl" style="font-size:25px;color:' + A.ink + '">Arrow<br>Bloom</div>' +
        '<div class="ui" style="font-size:12.5px;font-weight:600;color:#4A5578;margin-top:10px;line-height:1.3">From the makers of Block Bloom</div>' +
        '<div class="ui" style="font-size:13px;font-weight:700;color:' + A.accent + ';margin-top:10px">Play free</div>');
      return page(w, h, bgArrow("lagoon"), html);
    }
    // 1200x628
    var bb = arrowBoard(ARROW_STATES.a, 43, "white"), bx = w - bb.w - 78, by = Math.round((h - bb.h) / 2);
    html += glow(bx + bb.w / 2, h / 2, 420, "#fff", 0.9);
    html += petals(w, h, 14, ["#FF8FB1", "#FFC94D", "#5CE1E6"], 77, 16, [[bx - 30, by - 30, bb.w + 60, bb.h + 60], [40, 70, 640, 340]]);
    html += box(bx, by, bb.w, bb.h, bb.html);
    html += praiseOnBoard(bx, by, 43, "Awesome!");
    html += box(72, 96, 620, 50, '<div class="ui" style="font-size:28px;font-weight:700;color:' + A.rose + '">' + MAKERS_BLOCK + "</div>");
    html += box(72, 160, 620, 200, headline(COPY.arrow.a, 82, A.ink, A.accent));
    html += box(72, h - 72 - 84, 560, 84, brand("arrow", 84, 36, A.ink, "#4A5578"));
    page(w, h, bgArrow("lagoon"), html);
  }

  function crossBlock(w, h) {
    var html = "", b = blockBoard(BLOCK_A, 60), bx = w - b.w - 72, by = Math.round((h - b.h) / 2);
    html += glow(bx + b.w / 2, h / 2, 380, "rgba(43,217,198,0.35)", 0.7) + glow(240, 140, 300, "rgba(124,92,255,0.45)", 0.6);
    html += confetti(w, h, 12, 55, 18, [[bx - 30, by - 30, b.w + 60, b.h + 60], [40, 70, 640, 360]]);
    html += box(bx, by, b.w, b.h, b.html);
    html += box(72, 96, 620, 50, '<div class="ui" style="font-size:28px;font-weight:700;color:' + K.teal + '">' + MAKERS_ARROW + "</div>");
    html += box(72, 160, 620, 200, headline(COPY.block.a, 82, "#fff", K.teal));
    html += box(72, h - 72 - 84, 560, 84, brand("block", 84, 36, "#fff", K.soft));
    page(w, h, BG_BLOCK, html);
  }

  // ---------- social templates (1080x1080, 1080x1920), each with a capture slot ----------
  /** A rounded frame around a real capture. crop = [x, y, w, h] in source pixels; the frame is bw wide. */
  function slotFrame(src, crop, bw, dark) {
    var cap = capture(src, crop, bw - 24, 34);
    return { w: bw, h: cap.h + 24, html: '<div style="width:' + bw + "px;height:" + (cap.h + 24) + "px;padding:12px;border-radius:46px;background:" + (dark ? "#0E0819" : A.ink) +
      ";box-shadow:0 30px 80px rgba(" + (dark ? "0,0,0,0.55" : "29,42,77,0.28") + ')">' + cap.html + "</div>" };
  }
  /** Frame width so that a crop fits a height budget. */
  function fitW(crop, maxH, maxW) { return Math.min(maxW, Math.round((maxH - 24) * crop[2] / crop[3]) + 24); }

  /** Stories: stack parts ({w,h,html}) centred inside the safe zone (top 250 px, bottom 340 px kept clear). */
  function story(w, h, parts, gap) {
    var top = 250, bottom = h - 340, total = 0, s = "";
    parts.forEach(function (p, i) { total += p.h + (i ? gap : 0); });
    var y = Math.round(top + (bottom - top - total) / 2);
    parts.forEach(function (p) { s += box(Math.round((w - p.w) / 2), y, p.w, p.h, p.html); y += p.h + gap; });
    return s;
  }
  function part(w, h, html) { return { w: w, h: h, html: html }; }
  function brandPart(game, dark) { return part(700, 104, '<div class="center">' + brand(game, 100, 44, dark ? "#fff" : A.ink, dark ? K.soft : "#4A5578") + "</div>"); }

  // capture crops (source px of a 1080x2400 capture): the board area, no status bar, no buttons
  var CROP = { daily: [40, 560, 1000, 1290], meadow: [20, 540, 1040, 1230], infinite: [30, 500, 1020, 1420] };

  function social(game, id, w, h) {
    var isStory = h > w, html = "", s;
    if (game === "arrow") {
      var fg = A.ink, sub = "#4A5578";
      if (id === 1) { // Daily Bloom (square)
        s = CFG.captures.arrowDaily ? slotFrame(CFG.captures.arrowDaily, CROP.daily, fitW(CROP.daily, 560, 600)) : arrowBoard(ARROW_STATES.b, 44, "white");
        html += petals(w, h, 14, ["#FF8FB1", "#FFC94D", "#FF5C93"], 91, 20, [[40, 40, w - 80, 300], [Math.round((w - s.w) / 2) - 30, 330, s.w + 60, s.h + 60], [250, 930, 580, 110]]);
        html += box(0, 60, w, 270, '<div class="ui" style="text-align:center;font-size:30px;font-weight:800;color:' + A.rose + ';letter-spacing:0.1em">DAILY BLOOM</div>' +
          '<div style="height:14px"></div>' + headline(["One board a day.", "The same for everyone."], 68, fg, A.rose, "center"));
        html += box(Math.round((w - s.w) / 2), 350, s.w, s.h, s.html);
        html += box(0, 942, w, 90, '<div class="center">' + brand("arrow", 84, 36, fg, sub) + "</div>");
        return page(w, h, "linear-gradient(170deg, #FCE6EF 0%, #FFFBFD 100%)", html);
      }
      if (id === 2) { // A journey of gardens (story)
        var gardens = [["Meadow", "#E6F4E9", "#237A4B"], ["Orchard", "#FFEEDC", "#B85A12"], ["Lagoon", "#E2EEFD", "#2563EB"], ["Dusk", "#EDE7FA", "#6A3FC4"], ["Aurora", "#E0F4F1", "#0B7C75"], ["Sakura", "#FDE8EF", "#B52B65"]];
        var chips = '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px">' + gardens.map(function (g) {
          return '<div class="ui" style="padding:12px 26px;border-radius:999px;background:' + g[1] + ";color:" + g[2] + ";font-weight:800;font-size:32px;box-shadow:0 0 0 2px " + g[2] + '33">' + g[0] + "</div>";
        }).join("") + "</div>";
        s = slotFrame(CFG.captures.arrowMeadow, CROP.meadow, fitW(CROP.meadow, 720, 700));
        html += petals(w, h, 16, ["#3DBE7A", "#FF8FB1", "#FFC94D"], 23, 24, [[60, 250, 960, 1330]]);
        html += story(w, h, [part(w, 210, headline(["A journey", "of gardens"], 100, fg, A.meadow, "center")), part(960, 140, chips), s, brandPart("arrow")], 36);
        return page(w, h, "linear-gradient(170deg, #E6F4E9 0%, #FAFDFB 100%)", html);
      }
      if (id === 3) { // Tap. Slide. Bloom. (story)
        s = slotFrame(CFG.captures.arrowInfinite, CROP.infinite, fitW(CROP.infinite, 860, 760));
        html += petals(w, h, 16, ["#FF8FB1", "#FFC94D", "#5CE1E6"], 61, 24, [[60, 250, 960, 1330]]);
        html += story(w, h, [part(w, 250, headline(["Tap. Slide.", "Bloom."], 120, fg, A.accent, "center")), s, brandPart("arrow")], 44);
        return page(w, h, bgArrow("lagoon"), html);
      }
      // id 4: Level 41 challenge (square), the board drawn in-kit (no capture needed)
      var bd = arrowBoard(ARROW_STATES.b, 54, "white");
      html += box(70, 130, 480, 300, headline(["Can you", "clear", "Level 41?"], 92, fg, A.accent));
      html += box(70, 470, 420, 140, '<div class="ui" style="font-size:30px;font-weight:600;color:#4A5578;line-height:1.4">How many hearts did you keep?</div>');
      html += box(w - bd.w - 80, Math.round((h - bd.h) / 2), bd.w, bd.h, bd.html);
      html += box(70, h - 90 - 84, 500, 84, brand("arrow", 84, 36, fg, sub));
      return page(w, h, bgArrow("lagoon"), html);
    }

    // ----- Block Bloom -----
    var bfg = "#fff", bsub = K.soft, shadow = "box-shadow:0 0 0 2px rgba(255,255,255,0.08), 0 30px 80px rgba(0,0,0,0.5)";
    html += glow(w * 0.8, h * 0.25, w * 0.5, "rgba(43,217,198,0.30)", 0.6) + glow(w * 0.15, h * 0.75, w * 0.5, "rgba(124,92,255,0.45)", 0.6);
    if (id === 1) { // Holiday Bloom event; the slot holds the home capture until an event capture exists
      var dates = '<div class="ui" style="text-align:' + (isStory ? "center" : "left") + ";font-size:" + (isStory ? 40 : 30) + "px;font-weight:800;color:" + K.yellow + ';letter-spacing:0.08em">24 DEC – 3 JAN</div>';
      if (isStory) {
        s = capture(CFG.captures.blockHome, HOME_CROP, 760, 40, shadow);
        html += confetti(w, h, 20, 13, 26, [[60, 250, 960, 1330]]);
        html += story(w, h, [part(w, 60, dates), part(w, 250, headline(["Holiday Bloom", "2x coins"], 116, bfg, K.teal, "center")), s, brandPart("block", true)], 40);
      } else {
        s = capture(CFG.captures.blockHome, HOME_CROP, 470, 40, shadow);
        html += confetti(w, h, 16, 13, 20, [[40, 80, 560, 420], [w - s.w - 100, (h - s.h) / 2 - 30, s.w + 60, s.h + 60], [40, 880, 560, 160]]);
        html += box(70, 120, 520, 60, dates);
        html += box(70, 180, 520, 300, headline(["Holiday", "Bloom", "2x coins"], 96, bfg, K.teal));
        html += box(w - s.w - 70, Math.round((h - s.h) / 2), s.w, s.h, s.html);
        html += box(70, h - 90 - 84, 500, 84, brand("block", 84, 36, bfg, bsub));
      }
      return page(w, h, BG_BLOCK, html);
    }
    if (id === 2) { // Drop. Clear. Bloom. (square) with the gameplay slot
      s = CFG.captures.blockPlaying ? slotFrame(CFG.captures.blockPlaying, [0, 470, 1080, 1120], 560, true) : blockBoard(BLOCK_A, (560 - 30) / 8.48);
      html += box(70, 150, 440, 300, headline(["Drop.", "Clear.", "Bloom."], 100, bfg, K.teal));
      html += box(70, 500, 400, 140, '<div class="ui" style="font-size:30px;font-weight:600;color:' + bsub + ';line-height:1.4">Fill a row or a column to clear it.</div>');
      html += box(w - s.w - 70, Math.round((h - s.h) / 2), s.w, s.h, s.html);
      html += box(70, h - 90 - 84, 500, 84, brand("block", 84, 36, bfg, bsub));
      return page(w, h, BG_BLOCK, html);
    }
    // id 3: No timer. No Wi-Fi needed. (story)
    s = capture(CFG.captures.blockHome, HOME_CROP, 800, 40, shadow);
    html += confetti(w, h, 18, 17, 26, [[60, 250, 960, 1330]]);
    html += story(w, h, [part(w, 250, '<div class="center" style="height:100%">' + benefitLines(COPY.block.c, ["clock", "offline"], 92, bfg, "rgba(43,217,198,0.18)", K.teal) + "</div>"), s, brandPart("block", true)], 48);
    return page(w, h, BG_BLOCK, html);
  }

  window.AdKit = {
    COPY: COPY,
    render: function (o) {
      if (o.kind === "cross") return o.game === "arrow" ? crossArrow(o.w, o.h) : crossBlock(o.w, o.h);
      if (o.kind === "social") return social(o.game, o.id, o.w, o.h);
      return o.game === "arrow" ? arrowAd(o.concept, o.w, o.h) : blockAd(o.concept, o.w, o.h);
    },
  };
})();
