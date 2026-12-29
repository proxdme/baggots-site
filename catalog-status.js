/*
 * BAGGOTS — СТАТУСЫ КАТАЛОГА
 * Меняйте только значение справа, затем сохраните файл (commit).
 *
 * available   — в наличии; можно запросить именно этот экземпляр
 * sold        — уже нашла хозяина; только обсуждение похожей модели
 * archive     — из коллекции; экземпляр недоступен
 * coming_soon — скоро; только информация о выходе
 * prototype   — прототип; обсуждение идеи
 * concept     — концепт; обсуждение идеи
 *
 * Статусы ниже сохранены из предыдущей рабочей версии.
 */
window.BAGGOTS_CATALOG_STATUS = {
  "red-zip":       "available", // Red Zip
  "kfc-goat":      "available", // KFC Goat
  "mystic-pocket": "available", // Mystic Pocket
  "yellow-line":   "available", // Yellow Line
  "london-mess":   "available", // London Mess
  "craft-one":     "available", // Craft One
  "coffee-run":    "available", // Coffee Run
  "denim-pocket":  "available", // Denim Pocket
  "denim-nomad":   "available", // Denim Nomad — уточнить фактическое наличие

  // GOAT Lab — отдельная лаборатория, не каталог складских остатков.
  "snake-bite":    "prototype", // Snake Bite
  "blue-canarinho":"prototype", // Blue Canarinho
  "swiss-shadow":  "prototype", // Swiss Shadow
  "baggie-line":   "concept"    // baggie
};
