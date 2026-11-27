import sandwichImg from "../assets/sandwich.png";
import fruitSaladImg from "../assets/FruitSalad.png";
import scrambledEggImg from "../assets/scrambledEgg.png";
import peanutButterToastImg from "../assets/peanutButterToast.png";
import maggieImg from "../assets/maggie.png";
import burritoImg from "../assets/burito.png";
import bananaShakeImg from "../assets/bananShake.png";
import omeletteImg from "../assets/omelete.png";

const recipes = [
  {
    id: 1,
    name: "Cheese Sandwich",
    category: "Snack",
    time: 5,
    servings: "1 serving",
    difficulty: "Easy",
    image: sandwichImg,
    imagePos: "center 62%",
    veg: true,
    description:
      "Crispy toasted bread layered with melted cheese, sweet corn, bell peppers, and herbs for a quick snack.",
    ingredients: [
      "2 bread slices",
      "1/2 cup grated cheese",
      "1 tbsp butter",
      "Chopped tomato & capsicum",
      "Oregano, chili flakes & salt",
    ],
    steps: [
      "Mix grated cheese with chopped tomato, capsicum, oregano, chili flakes, and a pinch of salt.",
      "Spread butter evenly on the outer sides of both bread slices.",
      "Spoon the cheesy veggie filling generously between the bread slices.",
      "Toast on a warm pan for 2–3 minutes per side until golden brown and the cheese melts.",
      "Slice diagonally and serve hot with ketchup.",
    ],
    tip: "Cook on low-medium heat with a lid for 1 minute so the cheese melts before the bread browns.",
  },
  {
    id: 2,
    name: "Fruit Salad",
    category: "Healthy",
    time: 10,
    servings: "2 servings",
    difficulty: "Easy",
    image: fruitSaladImg,
    veg: true,
    description:
      "A bright, refreshing bowl of seasonal fruits tossed lightly with sweet honey.",
    ingredients: [
      "1 sliced kiwi",
      "1/2 cup pineapple chunks",
      "1/2 cup fresh berries",
      "1/2 cup diced papaya or mango",
      "1 tbsp honey",
    ],
    steps: [
      "Wash all the fruits thoroughly under cold water and pat dry.",
      "Peel and chop the kiwi, pineapple, and papaya/mango into bite-sized cubes.",
      "Combine all chopped fruits and berries in a large serving bowl.",
      "Drizzle honey over the fruits and toss gently so nothing gets mashed.",
      "Chill for 5 minutes and serve fresh.",
    ],
    tip: "Add a squeeze of fresh lime juice to brighten the fruit flavors and keep everything crisp.",
  },
  {
    id: 3,
    name: "Scrambled Eggs",
    category: "Breakfast",
    time: 8,
    servings: "1 serving",
    difficulty: "Easy",
    image: scrambledEggImg,
    veg: false,
    description:
      "Soft, fluffy, buttery scrambled eggs cooked slowly on low heat for a cozy morning breakfast.",
    ingredients: [
      "2 fresh eggs",
      "1 tbsp butter",
      "Pinch of salt",
      "Pinch of black pepper",
      "Fresh parsley (for garnish)",
    ],
    steps: [
      "Crack the eggs into a bowl, add salt and pepper, then whisk gently until smooth.",
      "Melt butter in a non-stick pan over low-medium heat.",
      "Pour in the beaten eggs and wait 10 seconds until the edges begin to set.",
      "Slowly push the eggs from the edges toward the center using a spatula to form soft curds.",
      "Remove from heat while still glossy and garnish with fresh parsley.",
    ],
    tip: "Keep the stove on low heat and never rush; that is the secret to creamy scrambled eggs.",
  },
  {
    id: 4,
    name: "Peanut Butter Banana Toast",
    category: "Breakfast",
    time: 5,
    servings: "1 serving",
    difficulty: "Easy",
    image: peanutButterToastImg,
    veg: true,
    description:
      "Warm crunchy toast topped with creamy peanut butter, sweet banana slices, and a light honey drizzle.",
    ingredients: [
      "2 bread slices",
      "2 tbsp creamy peanut butter",
      "1 ripe banana",
      "1 tsp honey (optional)",
    ],
    steps: [
      "Toast the bread slices until golden and crisp.",
      "Spread peanut butter generously over the warm toast so it softens slightly.",
      "Slice the banana into even rounds and layer them neatly on top.",
      "Finish with a light drizzle of honey and serve right away.",
    ],
    tip: "Sprinkle a pinch of cinnamon or chia seeds on top for extra crunch.",
  },
  {
    id: 5,
    name: "Vegetable Masala Maggi",
    category: "Lunch",
    time: 10,
    servings: "1–2 servings",
    difficulty: "Easy",
    image: maggieImg,
    veg: true,
    description:
      "Steaming hot masala noodles loaded with sautéed onions, bell peppers, tomatoes, and fresh coriander.",
    ingredients: [
      "1 pack Maggi noodles + tastemaker",
      "1.5 cups water",
      "Chopped onion, tomato & capsicum",
      "1 green chili (optional)",
      "1 tbsp oil & fresh coriander",
    ],
    steps: [
      "Heat oil in a pan and sauté chopped onions, green chili, and capsicum for 2 minutes.",
      "Add chopped tomatoes and cook until soft, then stir in the tastemaker spice mix.",
      "Pour in 1.5 cups of water and bring it to a gentle boil.",
      "Break in the noodle cake and cook for 2–3 minutes until the noodles are tender and saucy.",
      "Garnish with fresh coriander leaves and serve hot.",
    ],
    tip: "Add a small cube of butter right at the end for a rich street-style finish.",
  },
  {
    id: 6,
    name: "Veggie Wrap",
    category: "Lunch",
    time: 12,
    servings: "1 serving",
    difficulty: "Easy",
    image: burritoImg,
    imagePos: "center 62%",
    veg: true,
    description:
      "Crisp golden tortilla stuffed with spiced paneer cubes, crunchy bell peppers, and zesty sauce.",
    ingredients: [
      "1 soft tortilla or roti",
      "100g paneer cubes",
      "Sliced bell peppers & onion",
      "2 tbsp spicy mayo or sauce",
      "1 tsp oil & pinch of chili flakes",
    ],
    steps: [
      "Sauté paneer cubes, onion, and bell peppers in a pan with a pinch of salt and chili flakes for 3–4 minutes.",
      "Warm the tortilla on a flat pan for 15 seconds so it folds smoothly.",
      "Spread sauce down the center and spoon in the warm paneer and pepper filling.",
      "Fold in the sides, roll tightly, and toast on the pan for 1 minute until lightly crisp.",
      "Slice in half diagonally and serve warm.",
    ],
    tip: "Sealing the folded wrap seam-side down on the hot pan keeps it from unrolling.",
  },
  {
    id: 7,
    name: "Banana Milkshake",
    category: "Drink",
    time: 5,
    servings: "1 tall glass",
    difficulty: "Easy",
    image: bananaShakeImg,
    imagePos: "center 42%",
    veg: true,
    description:
      "Thick, naturally sweet chilled banana milkshake topped with whipped cream and a banana slice.",
    ingredients: [
      "1 ripe banana",
      "1 glass cold milk",
      "1 tbsp sugar or honey",
      "3–4 ice cubes",
      "Whipped cream (optional)",
    ],
    steps: [
      "Peel the banana and break it into small chunks inside a blender jar.",
      "Pour in the cold milk and add sugar (or honey) along with the ice cubes.",
      "Blend on high speed for 30–45 seconds until creamy and frothy.",
      "Pour into a tall glass, garnish with whipped cream and a banana slice, and serve chilled.",
    ],
    tip: "Use a spotty ripe banana—it makes the shake much sweeter and creamier.",
  },
  {
    id: 8,
    name: "Simple Omelette",
    category: "Breakfast",
    time: 10,
    servings: "1 serving",
    difficulty: "Easy",
    image: omeletteImg,
    veg: false,
    description:
      "A classic golden folded omelette cooked in butter until tender inside and lightly crisp outside.",
    ingredients: [
      "2 fresh eggs",
      "1 tbsp butter or oil",
      "Pinch of salt",
      "Pinch of black pepper",
      "Fresh herbs (optional)",
    ],
    steps: [
      "Crack the eggs into a bowl with salt and pepper, then whisk until well combined.",
      "Melt butter in a non-stick pan over medium heat and swirl to coat evenly.",
      "Pour in the beaten eggs and cook undisturbed for 1–2 minutes until the base sets.",
      "Gently fold the omelette in half with a spatula and cook for 30 seconds more.",
      "Slide onto a warm plate and serve immediately.",
    ],
    tip: "Let the pan heat gently before adding the eggs so the omelette folds cleanly without sticking.",
  },
];

export default recipes;
