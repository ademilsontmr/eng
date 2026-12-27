// The site's whole taxonomy. Category slugs are the first URL segment and topic slugs the second.
// Topic slugs must be unique across all categories. Every category has exactly five topics, and the
// menu exactly five entries, so that each row on the site is full.
const define = (slug: string, name: string, description: string, topics: [string, string, string][], folder = `/${slug}/`) => ({
  slug,
  href: `/${slug}/`,
  name,
  description,
  topics: topics.map(([slug, name, description]) => ({ slug, name, description, href: `${folder}${slug}/` })),
});

export const categories = [
  define('engineering', 'Engineering & Aviation', 'How machines, circuits, structures, materials and aircraft work.', [
    ['mechanical-engineering', 'Mechanical Engineering', 'Gears, hydraulics, engines and the mechanics behind moving machines.'],
    ['electrical-engineering', 'Electrical Engineering', 'Motors, power, circuits and the systems that deliver electricity.'],
    ['civil-engineering', 'Civil Engineering', 'Bridges, buildings, roads and the structures that hold them up.'],
    ['materials-engineering', 'Materials Engineering', 'Metals, polymers, ceramics and composites, and how to choose between them.'],
    ['aviation-space', 'Aviation & Space', 'Aircraft, engines, rockets and telescopes, and the engineering that makes them safe.'],
  ]),
  define('technology', 'Technology & Health', 'The chips, computers, models and medical devices behind modern technology.', [
    ['artificial-intelligence', 'Artificial Intelligence', 'How AI and machine learning work, and where engineers use them.'],
    ['computer-hardware', 'Computer Hardware', 'Processors, graphics cards, memory and what sets them apart.'],
    ['semiconductors', 'Semiconductors', 'Transistors, chip manufacturing and the materials that make them possible.'],
    ['cloud-data-centers', 'Cloud & Data Centers', 'Cloud and edge computing, and the buildings and networks that run them.'],
    ['health-technology', 'Health Technology', 'Scanners, implants and medical devices: how they work and what they can show.'],
  ]),
  define('robotics-automation', 'Robotics & Automation', 'Robots, controllers and the systems that run modern factories.', [
    ['industrial-robotics', 'Industrial Robotics', 'Types of industrial robots, how they move and the work they do.'],
    ['factory-automation', 'Factory Automation', 'How automated production lines work, from sensors to conveyors.'],
    ['plc-systems', 'PLC Systems', 'Programmable logic controllers: how they work and how to program them.'],
    ['manufacturing-engineering', 'Manufacturing Engineering', 'CNC machining, casting, forming and the processes that turn designs into parts.'],
    ['smart-manufacturing', 'Smart Manufacturing', 'Connected machines, industrial data and the digital factory.'],
  ]),
  define('engineering-software', 'Software & Security', 'The tools engineers use to draw, simulate and build, and how to keep systems safe.', [
    ['cad-software', 'CAD Software', 'AutoCAD, SolidWorks and other tools for drawing and 3D modeling.'],
    ['simulation-software', 'Simulation Software', 'Finite element analysis, fluid dynamics and tools such as MATLAB.'],
    ['bim-software', 'BIM Software', 'Revit and other tools for modeling and managing buildings.'],
    ['engineering-tools', 'Engineering Tools', 'Software comparisons and practical advice for choosing the right tool.'],
    ['cybersecurity', 'Cybersecurity', 'How systems are attacked and how to protect them, from office networks to factories.'],
  ]),
];

// Reference pages. Shown in the menus next to the categories, but articles are not filed here:
// add `guide: true` to an article to list it under How Things Work, or `science: true` for Science.
export const guide = define('guide', 'Guide', 'The basics of engineering in one place: how things work, the science behind them, degrees, unit conversions and a glossary.', [
  ['how-things-work', 'How Things Work', 'Clear explanations of the machines and systems behind everyday technology.'],
  ['science', 'Science', 'Discoveries in physics, chemistry, materials and space, explained in plain language.'],
  ['engineering-degrees', 'Engineering Degrees', 'What you study in fifty engineering majors, where graduates work and what they earn.'],
  ['unit-converter', 'Unit Converter', 'Convert metric and US units for length, pressure, torque, power and more.'],
  ['glossary', 'Glossary', 'Engineering terms explained in plain language, from actuator to yield strength.'],
], '/guide/');

export const menu = [...categories, guide];
for (const c of menu) if (menu.length !== 5 || c.topics.length !== 5) throw new Error(`The menu and "${c.name}" must have five entries each`);

/** Name and description of one of the guide's sections. */
export function guideTopic(slug: string) {
  const topic = guide.topics.find((t) => t.slug === slug);
  if (!topic) throw new Error(`"${slug}" is not a section of the guide`);
  return topic;
}

export type Category = (typeof categories)[number];

export const topicSlugs = categories.flatMap((c) => c.topics.map((t) => t.slug));
