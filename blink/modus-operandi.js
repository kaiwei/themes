// Modus Operandi for Blink Shell, with side margins.
// Colors from https://github.com/protesilaos/modus-themes (GPL-3.0-or-later).
var theme = {
  color: [
    '#000000',
    '#a60000',
    '#006800',
    '#6f5500',
    '#0031a9',
    '#721045',
    '#005e8b',
    '#a6a6a6',
    '#595959',
    '#972500',
    '#00663f',
    '#884900',
    '#3548cf',
    '#531ab6',
    '#005f5f',
    '#ffffff',
  ],
  foreground: '#000000',
  background: '#ffffff',
};

term_applySexyTheme(theme);

term_set('cursor-color', 'rgba(0, 0, 0, 0.5)');
term_set('cursor-blink', true);

// Side margin so text clears the screen edges.
var margin = document.createElement('style');
margin.textContent = 'html { background: #ffffff; } body { position: absolute !important; top: 0; bottom: 0; left: 8px; right: 8px; width: auto !important; }';
document.head.appendChild(margin);
