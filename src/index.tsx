import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// Fonts
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/arizonia/400.css";
// Bootstrap (optional — installed above)
import 'bootstrap/dist/css/bootstrap.min.css';
// Project CSS and vendor CSS files
import './assets/css/animate.css';
import './assets/css/owl.carousel.min.css';
import './assets/css/owl.theme.default.min.css';
import './assets/css/magnific-popup.css';
import './assets/css/bootstrap-datepicker.css';
import './assets/css/jquery.timepicker.css';
import './assets/css/flaticon.css';
import './assets/css/style.css';
// Vendor scripts and plugins that rely on jQuery.
// Ensure jQuery is installed via npm and set as a global so plugins can use it.
import './setupJQuery';

// Import plugins from the local assets (imports are order-dependent)
// jquery-migrate loaded via CDN in public/index.html to avoid AMD/UMD define issues when bundling
import './assets/js/jquery.waypoints.min.js';
import './assets/js/jquery.stellar.min.js';
import './assets/js/jquery.magnific-popup.min.js';
import './assets/js/jquery.animateNumber.min.js';
import './assets/js/owl.carousel.min.js';
// Using the installed bootstrap bundle (includes Popper) avoids requiring ABI-specific local copies
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/js/scrollax.min.js';
import './assets/js/bootstrap-datepicker.js';
import './assets/js/range.js';
import './assets/js/google-map.js';
import './assets/js/main.js';
const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  // StrictMode renders components twice → breaks old jQuery plugins.
  // REMOVE StrictMode to avoid double DOM mounting.
  <App />
);

// -----------------------------
// 🔥 SAFELY INIT JQUERY PLUGINS
// -----------------------------
function runJqueryPlugins() {
  if (!(window as any).$) return;

  const $ = (window as any).$;

  // Wait until React DOM is fully rendered and window loaded
  $(window).on("load", () => {
    setTimeout(() => {
      // Recalculate layout to avoid getClientRects error
      $(window).trigger("resize");

      // Run plugin initializers exported from main.js
      if ((window as any).initThemePlugins) {
        (window as any).initThemePlugins();
      }

      // If Google Map initializer exists, run it safely
      if ((window as any).initGoogleMap) {
        (window as any).initGoogleMap();
      }
    }, 200);
  });
}

runJqueryPlugins();

// Performance
reportWebVitals();
