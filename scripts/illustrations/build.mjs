// Draws every illustration: node scripts/illustrations/build.mjs [name...]
// Subcategory drawings are named after the topic slug, article drawings after the article.
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import * as aerospace from './aerospace.mjs';
import * as articles from './articles.mjs';
import * as circuits from './circuits.mjs';
import * as energy from './energy.mjs';
import * as engineering from './engineering.mjs';
import * as guide from './guide.mjs';
import * as health from './health.mjs';
import * as home from './home.mjs';
import * as robotics from './robotics.mjs';
import * as software from './software.mjs';
import * as technology from './technology.mjs';

const drawings = {
  'home': home.campus,
  'topics/mechanical-engineering': engineering.mechanicalEngineering,
  'topics/electrical-engineering': engineering.electricalEngineering,
  'topics/civil-engineering': engineering.civilEngineering,
  'topics/materials-engineering': engineering.materialsEngineering,
  'topics/manufacturing-engineering': engineering.manufacturingEngineering,
  'topics/aviation-space': aerospace.airliner,
  'topics/health-technology': health.scanner,
  'topics/artificial-intelligence': technology.artificialIntelligence,
  'topics/computer-hardware': technology.computerHardware,
  'topics/semiconductors': technology.semiconductors,
  'topics/cloud-data-centers': technology.cloudDataCenters,
  'topics/cybersecurity': technology.cybersecurity,
  'topics/industrial-robotics': robotics.industrialRobotics,
  'topics/factory-automation': robotics.factoryAutomation,
  'topics/plc-systems': robotics.plcSystems,
  'topics/smart-manufacturing': robotics.smartManufacturing,
  'topics/cad-software': software.cadSoftware,
  'topics/simulation-software': software.simulationSoftware,
  'topics/bim-software': software.bimSoftware,
  'topics/engineering-tools': software.engineeringTools,
  'topics/wind-power': energy.windPower,
  'topics/solar-power': energy.solarPower,
  'topics/nuclear-energy': energy.nuclearEnergy,
  'topics/electric-vehicles': energy.electricVehicles,
  'topics/batteries-storage': energy.batteriesStorage,
  'topics/how-things-work': guide.howThingsWork,
  'topics/science': guide.science,
  'topics/engineering-degrees': guide.degrees,
  'topics/unit-converter': guide.unitConverter,
  'topics/glossary': guide.glossary,
  'articles/how-the-webb-telescope-works': aerospace.telescope,
  'articles/how-gear-ratios-work': articles.gearRatio,
  'articles/how-wind-turbines-work': articles.windTurbine,
  'articles/how-fast-ev-charging-works': articles.evCharging,
  'articles/molten-salt-solar-plant-china': energy.solarTower,
  'articles/how-plcs-work': articles.plcScan,
  'articles/ai-vs-machine-learning-vs-deep-learning': articles.nestedAi,
  'articles/cad-vs-cae-vs-cam-vs-bim': articles.fourTools,
  'articles/f1-circuits': circuits.bankedCorner,
};

const out = fileURLToPath(new URL('../../src/assets/illustrations/', import.meta.url));
for (const dir of ['topics', 'articles']) mkdirSync(out + dir, { recursive: true });
const only = process.argv.slice(2);
await Promise.all(Object.entries(drawings)
  .filter(([name]) => !only.length || only.some((o) => name.endsWith(o)))
  .map(([name, draw]) => sharp(Buffer.from(draw()), { limitInputPixels: false }).webp({ quality: 92 }).toFile(`${out}${name}.webp`)
    .then((f) => console.log(name, `${f.width}x${f.height}`, `${Math.round(f.size / 1024)} KB`))));
