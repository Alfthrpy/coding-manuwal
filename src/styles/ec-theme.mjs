// Tema Expressive Code (docs/DESIGN.md §6.8). Warna sintaks harus literal (EC memprosesnya),
// jadi nilainya mencerminkan tokens.css; src/styles/tokens.test.ts memastikan keduanya sama.
import { ExpressiveCodeTheme } from '@astrojs/starlight/expressive-code';

export const syntaxPalette = {
  dark: {
    bg: '#181b18',
    ink: '#e9ece6',
    kw: '#ff9e6b',
    fn: '#d8c46a',
    str: '#8cc8ff',
    num: '#86c96f',
    cm: '#8b9387',
  },
  light: {
    bg: '#f5f7f4',
    ink: '#141713',
    kw: '#ad4609',
    fn: '#6d5a00',
    str: '#0b5cad',
    num: '#23672a',
    cm: '#5d655a',
  },
};

function makeTheme(name, type, p) {
  return new ExpressiveCodeTheme({
    name,
    type,
    colors: { 'editor.background': p.bg, 'editor.foreground': p.ink },
    settings: [
      { settings: { foreground: p.ink } },
      {
        scope: ['comment', 'punctuation.definition.comment'],
        settings: { foreground: p.cm, fontStyle: 'italic' },
      },
      {
        scope: [
          'keyword',
          'storage',
          'storage.type',
          'keyword.control',
          'keyword.operator.new',
          'keyword.operator.expression',
          'keyword.operator.logical.python',
        ],
        settings: { foreground: p.kw },
      },
      {
        scope: [
          'entity.name.function',
          'support.function',
          'meta.function-call entity.name.function',
          'meta.function-call.generic',
          'entity.name.type',
          'entity.name.class',
          'support.class',
        ],
        settings: { foreground: p.fn },
      },
      { scope: ['string', 'string.quoted'], settings: { foreground: p.str } },
      {
        scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant'],
        settings: { foreground: p.num },
      },
      {
        scope: ['keyword.operator', 'punctuation', 'meta.brace'],
        settings: { foreground: p.ink },
      },
    ],
  });
}

export const ecThemes = [
  makeTheme('dsa-dojo-dark', 'dark', syntaxPalette.dark),
  makeTheme('dsa-dojo-light', 'light', syntaxPalette.light),
];

// UI bingkai kode memakai token CSS langsung (ikut tema situs).
export const ecStyleOverrides = {
  borderRadius: 'var(--r-4)',
  borderWidth: '1px',
  borderColor: 'var(--line)',
  codeBackground: 'var(--bg-2)',
  codeForeground: 'var(--ink)',
  codeFontFamily: 'var(--font-mono)',
  codeFontSize: 'var(--fs-4)',
  codeLineHeight: '1.7',
  codePaddingInline: 'var(--s-4)',
  uiFontFamily: 'var(--font-ui)',
  uiFontSize: 'var(--fs-4)',
  uiLineHeight: '1.6',
  frames: {
    editorBackground: 'var(--bg-2)',
    editorActiveTabBackground: 'var(--bg-3)',
    editorActiveTabForeground: 'var(--ink)',
    editorActiveTabBorderColor: 'var(--acc)',
    editorActiveTabIndicatorTopColor: 'transparent',
    editorActiveTabIndicatorBottomColor: 'var(--acc)',
    editorTabBarBackground: 'var(--bg-2)',
    editorTabBarBorderBottomColor: 'var(--line)',
    terminalBackground: 'var(--bg-2)',
    terminalTitlebarBackground: 'var(--bg-2)',
    terminalTitlebarForeground: 'var(--dim)',
    terminalTitlebarBorderBottomColor: 'var(--line)',
    inlineButtonForeground: 'var(--ink)',
    inlineButtonBackground: 'var(--ink)',
    inlineButtonBackgroundIdleOpacity: '0',
    inlineButtonBackgroundHoverOrFocusOpacity: '0.12',
    inlineButtonBackgroundActiveOpacity: '0.2',
    inlineButtonBorder: 'var(--line-strong)',
    inlineButtonBorderOpacity: '1',
    tooltipSuccessBackground: 'var(--h4)',
    tooltipSuccessForeground: 'var(--on-h4)',
    frameBoxShadowCssValue: 'none',
  },
  textMarkers: {
    markBackground: 'var(--acc-tint)',
    markBorderColor: 'var(--acc)',
    lineMarkerAccentWidth: '0.25rem',
    insBackground: 'var(--cmp-tint)',
    insBorderColor: 'var(--cmp)',
    delBackground: 'var(--bad-tint)',
    delBorderColor: 'var(--bad)',
  },
};
