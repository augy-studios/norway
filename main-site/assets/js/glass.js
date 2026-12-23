// What is liquid glass here: the dialogs and the chart tooltips, which float
// over the page. The cards are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [".modal", ".chart-tooltip"],
});
