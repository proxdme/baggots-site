/* baggots — seasonal configuration. Change true to false after the holidays. */
window.BAGGOTS_CONFIG = {
  seasonalEnabled: true
};
document.documentElement.dataset.seasonal = window.BAGGOTS_CONFIG.seasonalEnabled ? "on" : "off";
