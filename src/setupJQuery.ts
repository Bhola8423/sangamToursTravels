import $ from 'jquery';

// Ensure jQuery is available globally for vendor scripts that access `window.$` or `window.jQuery`.
if (typeof window !== 'undefined') {
  (window as any).$ = $;
  (window as any).jQuery = $;
}

export default $;
