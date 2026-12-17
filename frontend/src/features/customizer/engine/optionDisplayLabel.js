const LAPEL_WIDTH_LABELS = {
  "lapel-shawl": {
    "shawl-1": "Wide",
    "shawl-2": "Slim",
    "shawl-3": "Wide",
    "shawl-4": "Standard",
    "shawl-5": "Slim",
    "shawl-6": "Standard",
    "shawl-7": "Slim",
    "double-breasted-notch-standard": "Standard",
    "double-breasted-notch-wide": "Wide",
  },
  "lapel-notch": {
    "notch-1": "Wide",
    "notch-2": "Standard",
    "notch-3": "Slim",
    "notch-4": "Standard",
    "notch-5": "Slim",
    "single-breasted-notch-slim": "Slim",
    "single-breasted-notch-wide": "Wide",
    "single-breasted-shawl-standard": "Standard",
    "single-breasted-shawl-wide": "Wide",
  },
};

export function getOptionDisplayLabel(groupId, option) {
  return LAPEL_WIDTH_LABELS[groupId]?.[option.id] ?? option.name;
}
