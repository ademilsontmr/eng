// The site's whole taxonomy. Category slugs are the first URL segment;
// topic slugs must be unique across all categories.
// `color` draws on light backgrounds, `onDark` on the navy covers.
const palette = {
  blue: { color: '#1e63c6', onDark: '#8ab8ff' },
  red: { color: '#d62839', onDark: '#ff7b86' },
  navy: { color: '#0b2d5b', onDark: '#ffffff' },
};

const define = (slug: string, name: string, ink: keyof typeof palette, description: string, topics: [string, string][]) => ({
  slug,
  name,
  ...palette[ink],
  description,
  topics: topics.map(([slug, name]) => ({ slug, name })),
});

export const categories = [
  define('engineering', 'Engineering', 'blue', 'How machines, circuits, structures and materials work, and how they are made.', [
    ['mechanical-engineering', 'Mechanical Engineering'],
    ['electrical-engineering', 'Electrical Engineering'],
    ['civil-engineering', 'Civil Engineering'],
    ['materials-engineering', 'Materials Engineering'],
    ['manufacturing-engineering', 'Manufacturing Engineering'],
  ]),
  define('technology-ai', 'Technology & AI', 'red', 'The models, chips, data centers and defenses behind modern computing.', [
    ['artificial-intelligence', 'Artificial Intelligence'],
    ['machine-learning', 'Machine Learning'],
    ['computer-hardware', 'Computer Hardware'],
    ['semiconductors', 'Semiconductors'],
    ['cloud-data-centers', 'Cloud Computing & Data Centers'],
    ['cybersecurity', 'Cybersecurity'],
  ]),
  define('renewable-energy', 'Renewable Energy', 'navy', 'How clean power is generated, stored and moved through the grid.', [
    ['solar-energy', 'Solar Energy'],
    ['wind-energy', 'Wind Energy'],
    ['hydropower', 'Hydropower'],
    ['green-hydrogen', 'Green Hydrogen'],
    ['battery-energy-storage', 'Battery Energy Storage'],
    ['smart-grids', 'Smart Grids'],
    ['energy-efficiency', 'Energy Efficiency'],
  ]),
  define('electric-vehicles', 'Electric Vehicles', 'blue', 'Batteries, motors, charging and the engineering of electric mobility.', [
    ['electric-cars', 'Electric Cars'],
    ['ev-batteries', 'EV Batteries'],
    ['charging-technology', 'Charging Technology'],
    ['hybrid-vehicles', 'Hybrid Vehicles'],
    ['autonomous-vehicles', 'Autonomous Vehicles'],
    ['ev-motors-powertrains', 'EV Motors & Powertrains'],
    ['charging-infrastructure', 'Charging Infrastructure'],
  ]),
  define('robotics-automation', 'Robotics & Automation', 'red', 'Robots, controllers and sensors, from the single cell to the whole factory.', [
    ['industrial-robotics', 'Industrial Robotics'],
    ['factory-automation', 'Factory Automation'],
    ['plc-control-systems', 'PLC & Control Systems'],
    ['smart-manufacturing', 'Smart Manufacturing'],
    ['industrial-iot', 'Industrial IoT'],
    ['sensors-machine-vision', 'Sensors & Machine Vision'],
  ]),
  define('engineering-software', 'Engineering Software', 'navy', 'The tools engineers use to draw, simulate, build and check their work.', [
    ['cad-software', 'CAD Software'],
    ['cae-simulation', 'CAE & Simulation'],
    ['bim-software', 'BIM Software'],
    ['cam-software', 'CAM Software'],
    ['engineering-tools', 'Engineering Tools'],
  ]),
];

export type Category = (typeof categories)[number];

export const topicSlugs = categories.flatMap((c) => c.topics.map((t) => t.slug));
