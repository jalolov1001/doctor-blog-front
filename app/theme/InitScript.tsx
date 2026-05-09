// Inline script that applies the right theme class to <html> *before* the
// page paints, eliminating any flash of incorrect theme. Runs synchronously
// in <head>. Reads the cookie; falls back to the OS preference.
//
// Kept tiny and dependency-free on purpose — this string is shipped verbatim.

const SCRIPT = `
(function(){
  try {
    var m = /(?:^|;\\s*)site-theme=([^;]+)/.exec(document.cookie || '');
    var pref = m ? decodeURIComponent(m[1]) : 'system';
    var dark = pref === 'dark' ||
      (pref !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var c = document.documentElement.classList;
    if (dark) c.add('dark'); else c.remove('dark');
  } catch (e) {}
})();
`.trim();

export default function ThemeInitScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
