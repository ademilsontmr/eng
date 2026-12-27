// The site's whole taxonomy. Category slugs are the first URL segment;
// topic slugs must be unique across all categories.
const define = (slug: string, name: string, description: string, topics: [string, string, string][], folder = `/${slug}/topics/`) => ({
  slug,
  href: `/${slug}/`,
  name,
  description,
  topics: topics.map(([slug, name, description]) => ({ slug, name, description, href: `${folder}${slug}/` })),
});

export const categories = [
  define('engineering', 'Engineering & Manufacturing', 'How machines, circuits, structures and materials work, and how they are made.', [
    ['mechanical-engineering', 'Mechanical Engineering', 'Gears, hydraulics, engines and the mechanics behind moving machines.'],
    ['electrical-engineering', 'Electrical Engineering', 'Motors, power, circuits and the systems that deliver electricity.'],
    ['civil-engineering', 'Civil Engineering', 'Bridges, buildings, roads and the structures that hold them up.'],
    ['materials-engineering', 'Materials Engineering', 'Metals, polymers, ceramics and composites, and how to choose between them.'],
    ['manufacturing-engineering', 'Manufacturing Engineering', 'CNC machining, casting, forming and the processes that turn designs into parts.'],
  ]),
  define('technology', 'Technology & Computing', 'The chips, computers, networks and models behind modern technology.', [
    ['artificial-intelligence', 'Artificial Intelligence', 'How AI and machine learning work, and where engineers use them.'],
    ['computer-hardware', 'Computer Hardware', 'Processors, graphics cards, memory and what sets them apart.'],
    ['semiconductors', 'Semiconductors', 'Transistors, chip manufacturing and the materials that make them possible.'],
    ['cloud-data-centers', 'Cloud & Data Centers', 'Cloud and edge computing, and the buildings and networks that run them.'],
    ['cybersecurity', 'Cybersecurity', 'How systems are attacked and how to protect them, from office networks to factories.'],
  ]),
  define('robotics-automation', 'Robotics & Automation', 'Robots, controllers and the systems that run modern factories.', [
    ['industrial-robotics', 'Industrial Robotics', 'Types of industrial robots, how they move and the work they do.'],
    ['factory-automation', 'Factory Automation', 'How automated production lines work, from sensors to conveyors.'],
    ['plc-systems', 'PLC Systems', 'Programmable logic controllers: how they work and how to program them.'],
    ['smart-manufacturing', 'Smart Manufacturing', 'Connected machines, industrial data and the digital factory.'],
  ]),
  define('engineering-software', 'Engineering Software', 'The tools engineers use to draw, simulate, build and check their work.', [
    ['cad-software', 'CAD Software', 'AutoCAD, SolidWorks and other tools for drawing and 3D modeling.'],
    ['simulation-software', 'Simulation Software', 'Finite element analysis, fluid dynamics and tools such as MATLAB.'],
    ['bim-software', 'BIM Software', 'Revit and other tools for modeling and managing buildings.'],
    ['engineering-tools', 'Engineering Tools', 'Software comparisons and practical advice for choosing the right tool.'],
  ]),
];

// Reference pages. Shown in the menus next to the categories, but articles are not filed here:
// add `guide: true` to an article to list it under How Things Work.
export const guide = define('guide', 'Guide', 'The basics of engineering in one place: how things work, unit conversions and the words engineers use.', [
  ['how-things-work', 'How Things Work', 'Clear explanations of the machines and systems behind everyday technology.'],
  ['unit-converter', 'Unit Converter', 'Convert metric and US units for length, pressure, torque, power and more.'],
  ['glossary', 'Glossary', 'Engineering terms explained in plain language, from actuator to yield strength.'],
], '/guide/');

export const menu = [...categories, guide];

export type Category = (typeof categories)[number];

export const topicSlugs = categories.flatMap((c) => c.topics.map((t) => t.slug));
