// Predefined meal recipes for suggestions
// These are used to provide meal suggestions based on user's macro targets

export interface RecipeData {
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  ingredients: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  instructions?: string;
}

export const recipes: RecipeData[] = [
  // Breakfast options
  {
    name: 'Omletă cu legume',
    mealType: 'breakfast',
    ingredients: ['3 ouă', '50g broccoli', '50g ardei', '1 lingură ulei de măsline'],
    calories: 320,
    protein: 22,
    carbs: 12,
    fats: 20,
    instructions: 'Bate ouăle, adaugă legumele tăiate și gătește în tigaie cu ulei.'
  },
  {
    name: 'Ovăz cu fructe și nuci',
    mealType: 'breakfast',
    ingredients: ['60g fulgi de ovăz', '200ml lapte', '1 banană', '20g nuci'],
    calories: 420,
    protein: 15,
    carbs: 55,
    fats: 15,
    instructions: 'Fierbe ovăzul în lapte, adaugă banana tăiată și nucile.'
  },
  {
    name: 'Smoothie proteic',
    mealType: 'breakfast',
    ingredients: ['1 măsură proteină', '1 banană', '200ml lapte de migdale', '1 lingură unt de arahide'],
    calories: 380,
    protein: 30,
    carbs: 35,
    fats: 12,
    instructions: 'Mixează toate ingredientele până obții o consistență cremoasă.'
  },
  {
    name: 'Clătite proteice',
    mealType: 'breakfast',
    ingredients: ['2 ouă', '1 banană', '30g proteină', '50ml lapte'],
    calories: 350,
    protein: 28,
    carbs: 30,
    fats: 10,
    instructions: 'Mixează ingredientele și gătește clătitele în tigaie antiaderentă.'
  },

  // Lunch options
  {
    name: 'Piept de pui cu orez și legume',
    mealType: 'lunch',
    ingredients: ['150g piept de pui', '100g orez brun', '150g broccoli', '1 lingură ulei de măsline'],
    calories: 520,
    protein: 45,
    carbs: 55,
    fats: 12,
    instructions: 'Gătește puiul la grătar, fierbe orezul și aburiește broccoli.'
  },
  {
    name: 'Salată cu ton și quinoa',
    mealType: 'lunch',
    ingredients: ['150g ton în apă', '100g quinoa', '100g salată verde', '50g roșii cherry', '1 lingură ulei de măsline'],
    calories: 450,
    protein: 40,
    carbs: 45,
    fats: 14,
    instructions: 'Fierbe quinoa, amestecă cu tonul și legumele proaspete.'
  },
  {
    name: 'Paste integrale cu pui și sos de roșii',
    mealType: 'lunch',
    ingredients: ['100g paste integrale', '120g piept de pui', '150g sos de roșii', 'busuioc'],
    calories: 480,
    protein: 38,
    carbs: 60,
    fats: 8,
    instructions: 'Fierbe pastele, gătește puiul și amestecă cu sosul de roșii.'
  },
  {
    name: 'Somon la cuptor cu cartofi dulci',
    mealType: 'lunch',
    ingredients: ['150g file de somon', '200g cartofi dulci', '100g sparanghel', 'lămâie'],
    calories: 550,
    protein: 42,
    carbs: 48,
    fats: 20,
    instructions: 'Coace somonul și cartofii la 180°C timp de 25 minute.'
  },

  // Dinner options
  {
    name: 'Friptură de vită cu salată',
    mealType: 'dinner',
    ingredients: ['150g friptură de vită', '150g salată mixtă', '50g avocado', '1 lingură ulei de măsline'],
    calories: 420,
    protein: 40,
    carbs: 15,
    fats: 25,
    instructions: 'Gătește friptura la grătar, servește cu salată și avocado.'
  },
  {
    name: 'Pește alb cu legume la abur',
    mealType: 'dinner',
    ingredients: ['180g file de cod', '200g legume mixte', '1 lingură unt', 'lămâie'],
    calories: 380,
    protein: 45,
    carbs: 20,
    fats: 12,
    instructions: 'Gătește peștele și legumele la abur, servește cu lămâie.'
  },
  {
    name: 'Supă cremă de legume cu pui',
    mealType: 'dinner',
    ingredients: ['100g piept de pui', '200g legume mixte', '50ml smântână', 'condimente'],
    calories: 320,
    protein: 30,
    carbs: 25,
    fats: 10,
    instructions: 'Fierbe legumele și puiul, mixează și adaugă smântână.'
  },
  {
    name: 'Tofu cu legume stir-fry',
    mealType: 'dinner',
    ingredients: ['150g tofu', '200g legume mixte', '2 linguri sos soia', '1 lingură ulei de susan'],
    calories: 360,
    protein: 25,
    carbs: 30,
    fats: 18,
    instructions: 'Prăjește tofu-ul și legumele în wok cu sos de soia.'
  },

  // Snack options
  {
    name: 'Iaurt grecesc cu fructe de pădure',
    mealType: 'snack',
    ingredients: ['150g iaurt grecesc', '80g fructe de pădure', '10g miere'],
    calories: 180,
    protein: 15,
    carbs: 22,
    fats: 4,
    instructions: 'Amestecă iaurtul cu fructele și mierea.'
  },
  {
    name: 'Hummus cu legume crude',
    mealType: 'snack',
    ingredients: ['100g hummus', '150g morcovi și țelină'],
    calories: 220,
    protein: 8,
    carbs: 25,
    fats: 10,
    instructions: 'Servește hummus-ul cu legumele tăiate în bețișoare.'
  },
  {
    name: 'Batoane proteice casnice',
    mealType: 'snack',
    ingredients: ['30g proteină', '50g fulgi de ovăz', '20g unt de arahide', '10g miere'],
    calories: 250,
    protein: 20,
    carbs: 28,
    fats: 8,
    instructions: 'Amestecă ingredientele, formează batoane și lasă la frigider.'
  },
  {
    name: 'Mere cu unt de migdale',
    mealType: 'snack',
    ingredients: ['1 măr mare', '20g unt de migdale'],
    calories: 200,
    protein: 4,
    carbs: 30,
    fats: 8,
    instructions: 'Taie mărul în felii și servește cu unt de migdale.'
  },
];
