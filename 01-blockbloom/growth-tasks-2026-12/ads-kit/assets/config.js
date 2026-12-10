/* Ad kit settings: swap an icon or a capture here, then re-render (build/render.sh).
 * Paths are relative to the creative's own folder (arrow/, block/, crosspromo/, social/).
 */
window.ADKIT_CONFIG = {
  // App icons. The Arrow Bloom icon is due to be replaced: put the new 512x512 PNG here.
  arrowIcon: "../assets/arrow/icon-512.png",
  blockIcon: "../assets/block/icon-512.png",

  // Real captures for the social templates (1080x2400 phone screenshots). Leave a value empty ("")
  // to fall back to the in-kit board drawing.
  captures: {
    arrowDaily: "../assets/arrow/capture-daily.png",
    arrowMeadow: "../assets/arrow/capture-meadow-l20.png",
    arrowInfinite: "../assets/arrow/capture-infinite-l101.png",
    blockHome: "../assets/block/capture-home.png",
    blockPlaying: "",
  },
};
