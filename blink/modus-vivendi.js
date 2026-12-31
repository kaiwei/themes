// Modus Vivendi for Blink Shell, with side margins.
// Colors from https://github.com/protesilaos/modus-themes (GPL-3.0-or-later).
var theme = {
  color: [
    '#000000',
    '#ff5f59',
    '#44bc44',
    '#d0bc00',
    '#2fafff',
    '#feacd0',
    '#00d3d0',
    '#a6a6a6',
    '#595959',
    '#ff6b55',
    '#00c06f',
    '#fec43f',
    '#79a8ff',
    '#b6a0ff',
    '#6ae4b9',
    '#ffffff',
  ],
  foreground: '#ffffff',
  background: '#000000',
};

term_applySexyTheme(theme);

term_set('cursor-color', 'rgba(255, 255, 255, 0.5)');
term_set('cursor-blink', true);

// Side margin so text clears the screen edges.
var margin = document.createElement('style');
margin.textContent = 'html { background: #000000; } body { position: absolute !important; top: 0; bottom: 0; left: 8px; right: 8px; width: auto !important; }';
document.head.appendChild(margin);
