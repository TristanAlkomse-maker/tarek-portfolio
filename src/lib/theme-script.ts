/**
 * Inline, render-blocking script placed in <head>. Applies the saved theme before first
 * paint so there is no flash. Dark is the default; we deliberately do not follow the OS
 * preference because dark is the brand's primary presentation.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('tm-theme');if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();`;
