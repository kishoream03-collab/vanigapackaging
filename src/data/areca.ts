export const arecaUrl = '/areca-leaf-plates.html';
export const arecaGroups = ['Round plates', 'Square plates', 'Rectangular plates', 'Bowls'] as const;
export const arecaMinimum = 1000;

const shapes = {
  'Round plates': { key: 'round', label: 'round plate' },
  'Square plates': { key: 'square', label: 'square plate' },
  'Rectangular plates': { key: 'rectangle', label: 'rectangular plate' },
  'Bowls': { key: 'bowl', label: 'deep bowl' },
};

function pack(shape: typeof shapes[keyof typeof shapes]) {
  return {
    image: shape.key + '-pack.webp',
    preview: '/images/areca/' + shape.key + '-small.webp',
    alt: `Areca leaf ${shape.label} mockup with a green Vaniga sleeve beside a matching stack`,
  };
}

export const arecaCover = pack(shapes['Square plates']);

function item(id: string, title: string, group: typeof arecaGroups[number],
  model: 'Classic Round' | 'Shallow Round' | 'Square Model',
  dimensions: string, dishes: [table: string, hand: string], heading = title) {
  const shape = shapes[group];
  // Each plate size has its own portions. Keep the existing bowl image URLs.
  const foodId = shape.key === 'bowl' ? 'bowl' : id;
  const [table, hand] = dishes;
  return {
    id, title, heading, group, model, dimensions: dimensions + ' cm', moq: arecaMinimum,
    kind: group === 'Bowls' ? 'bowl' : 'plate',
    href: '/areca-leaf-plates/' + id + '/',
    shape: shape.key,
    foodId,
    cover: pack(shape),
    photos: [
      pack(shape),
      { image: id + '.svg', alt: `${title} size guide, ${dimensions} cm` },
      { image: foodId + '-table.webp', alt: `${table} on the ${title} in areca leaf` },
      { image: shape.key + '-top.webp', alt: `Overhead view of the empty ${shape.label} showing the palm leaf grain` },
      { image: foodId + '-serve.svg', alt: `Hands holding the ${title} with ${hand}` },
    ],
  };
}

export const areca = [
  item('12-inch-round-plate', '12″ Round Plate', 'Round plates', 'Classic Round', '30 × 3',
    ['Hyderabadi chicken biryani with egg, onion and lime', 'a Kerala-style rice meal with vegetables, papadam and banana chips']),
  item('10-inch-round-plate', '10″ Round Plate', 'Round plates', 'Classic Round', '25 × 3',
    ['Lemon rice with potato roast and mango pickle', 'chole and two pooris']),
  item('8-inch-round-plate', '8″ Round Plate', 'Round plates', 'Classic Round', '20 × 3',
    ['Two idlis and a medu vada with chutneys', 'kanda poha with peanuts, sev and lime']),
  item('6-inch-deep-bowl', '6″ Deep Bowl', 'Bowls', 'Classic Round', '15 × 3.5',
    ['Mango and pomegranate with mint', 'sprouted lentil salad']),
  item('12-inch-shallow-round', '12″ Shallow Round', 'Round plates', 'Shallow Round', '30 × 2',
    ['A rolled masala dosa with three chutneys', 'chicken tikka, grilled vegetables and naan']),
  // Keep the original ID for existing product and quote links.
  item('10-inch-deep-round-plate', '10″ Shallow Round Plate', 'Round plates', 'Shallow Round', '25 × 2',
    ['Aloo parathas with pickle and cucumber', 'a Bombay vegetable sandwich cut into quarters'], '10″ Shallow Round'),
  item('9-inch-round-plate', '9″ Round Plate', 'Round plates', 'Shallow Round', '23 × 2',
    ['Three mini vegetable uttapams with coconut chutney', 'five sev puris']),
  item('8-inch-shallow-round', '8″ Shallow Round', 'Round plates', 'Shallow Round', '20 × 2',
    ['Two samosas with mint chutney', 'three masala vadas with coconut chutney']),
  item('7-inch-deep-round-plate', '7″ Deep Round Plate', 'Round plates', 'Shallow Round', '18 × 3',
    ['One vada pav with garlic chutney and a green chilli', 'two aloo tikkis with chutneys']),
  item('6-inch-shallow-round', '6″ Shallow Round', 'Round plates', 'Shallow Round', '15 × 2',
    ['One pistachio-topped jalebi', 'one saffron-topped modak']),
  item('10-inch-square-plate', '10″ Square Plate', 'Square plates', 'Square Model', '25 × 25 × 2',
    ['Chapatis, pulao, aloo gobi, cucumber and pickle', 'vegetable chow mein and chilli paneer']),
  item('8-inch-square-plate', '8″ Square Plate', 'Square plates', 'Square Model', '20 × 20 × 2',
    ['Two paneer tikka skewers with mint chutney', 'Gujarati khandvi with coconut and chutney']),
  item('7-inch-square-plate', '7″ Square Plate', 'Square plates', 'Square Model', '18 × 18 × 2',
    ['Four pieces of khaman dhokla with coconut and curry leaves', 'three vegetable cutlets and chutney']),
  item('6-inch-square-plate', '6″ Square Plate', 'Square plates', 'Square Model', '15 × 15 × 2',
    ['Two motichoor laddus with pistachios', 'two pieces of kaju katli']),
  item('9-by-6-inch-rectangle-plate', '9″ × 6″ Rectangle Plate', 'Rectangular plates', 'Square Model', '23 × 15 × 2',
    ['A paneer kathi roll cut in half with green chutney', 'four paniyarams with podi and coconut chutney']),
];
export type ArecaItem = typeof areca[number];
