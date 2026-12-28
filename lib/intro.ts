/**
 * The intro state lives on <html data-intro>. An inline script sets it before
 * the first paint, so returning visitors never see a flash of the preloader.
 *   play: preloader is running    skip: not needed    done: finished
 */
export const INTRO_KEY = "ktl-intro-seen";
export const INTRO_EVENT = "ktl:intro-reveal";

export const introScript = `(function(d){var s="play";try{if(sessionStorage.getItem("${INTRO_KEY}")||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)s="skip"}catch(e){s="skip"}d.dataset.intro=s})(document.documentElement)`;

export const introIsPlaying = () =>
  document.documentElement.dataset.intro === "play";
