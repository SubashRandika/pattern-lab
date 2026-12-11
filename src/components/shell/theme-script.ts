/** Runs before first paint so a saved light theme never flashes dark. */
export const themeScript = `try{if(localStorage.getItem('pl-theme')==='light')document.documentElement.dataset.theme='light'}catch{}`
