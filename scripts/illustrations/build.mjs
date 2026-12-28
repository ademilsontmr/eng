// Draws every illustration: node scripts/illustrations/build.mjs [name...] [--view]
// --view also makes a PNG with the drawing as the article, a phone and a list show it.
// Subcategory drawings are named after the topic slug, article drawings after the article.
// Every file in drawings/ is the drawing of one article and is found by its name: there is no list to edit.
import { mkdirSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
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

const folder = new URL('./drawings/', import.meta.url);
for (const file of readdirSync(folder).filter((f) => f.endsWith('.mjs'))) drawings[`articles/${file.replace('.mjs', '')}`] = (await import(new URL(file, folder).href)).default;

// Drawings of the engineering degrees, by group, named after the degree
const degrees = new URL('./degrees/', import.meta.url);
for (const file of readdirSync(degrees).filter((f) => f !== 'kit.mjs')) for (const [slug, draw] of Object.entries((await import(new URL(file, degrees).href)).default)) drawings[`degrees/${slug}`] = draw;

const out = fileURLToPath(new URL('../../src/assets/illustrations/', import.meta.url));
for (const dir of ['topics', 'articles', 'degrees']) mkdirSync(out + dir, { recursive: true });
const only = process.argv.slice(2).filter((a) => a !== '--view'), view = process.argv.includes('--view');
const wanted = Object.entries(drawings).filter(([name]) => !only.length || only.some((o) => name.endsWith(`/${o}`) || name === o || name.startsWith(o.endsWith('/') ? o : `${o}/`)));
if (!wanted.length) throw new Error(`There is no drawing called ${only.join(', ')}`);
await Promise.all(wanted.map(async ([name, draw]) => {
  const f = await sharp(Buffer.from(draw()), { limitInputPixels: false }).webp({ quality: 92 }).toFile(`${out}${name}.webp`);
  console.log(name, `${f.width}x${f.height}`, `${Math.round(f.size / 1024)} KB`);
  if (!view) return;
  // The site shows 16:9, so a little of the top and bottom is cut
  const at = async (width, left, top) => ({ input: await sharp(`${out}${name}.webp`).resize(width, Math.round((width * 9) / 16), { fit: 'cover' }).png().toBuffer(), left, top });
  const file = `${tmpdir()}/${name.split('/').pop()}.png`;
  await sharp({ create: { width: 1420, height: 540, channels: 3, background: '#ffffff' } }).composite([await at(960, 0, 0), await at(358, 1000, 0), await at(112, 1000, 240)]).png().toFile(file);
  console.log(`  look at it: ${file}`);
}));
