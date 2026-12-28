/**
 * The intro state lives on <html data-intro>. An inline script sets it before
 * the first paint, so visitors never see a flash of the preloader.
 *   play: loading    reveal: opening    skip: not needed    done: finished
 * It plays on the first visit and on a refresh, and never between pages.
 */
export const INTRO_KEY = "ktl-intro-seen";
export const INTRO_EVENT = "ktl:intro-reveal";

export const introScript = `(function(d){var s="play";try{var n=performance.getEntriesByType("navigation")[0];var again=sessionStorage.getItem("${INTRO_KEY}")&&!(n&&n.type==="reload");if(again||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)s="skip"}catch(e){s="skip"}if(s==="play"&&"scrollRestoration" in history){history.scrollRestoration="manual"}d.dataset.intro=s})(document.documentElement)`;

export const introIsPlaying = () =>
  document.documentElement.dataset.intro === "play";
