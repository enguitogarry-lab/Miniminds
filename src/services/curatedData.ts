import { TopicDetail } from '../types';

export const CURATED_TOPICS: TopicDetail[] = [
  {
    id: 'turquoise',
    title: 'Turquoise',
    category: 'Colors & Spellings',
    categoryEmoji: '🎨',
    shortSummary: 'A magical blue-green gemstone color that feels like a tropical sea.',
    fullExplanation: 'Turquoise is a bright, refreshing blue-green color named after the precious turquoise mineral stone found in dry desert places. Ancient pharaohs in Egypt and Aztec emperors loved turquoise jewelry! In painting and color theory, you make turquoise by mixing sky blue with sea green and a pinch of bright yellow.',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'TURQUOISE',
      letters: ['T', 'U', 'R', 'Q', 'U', 'O', 'I', 'S', 'E'],
      syllables: ['Tur', 'quoise'],
      phonetic: 'TUR-kwoyz (or TUR-kwoys)',
      vowelCount: 5,
      consonantCount: 4,
      mnemonic: 'Think: TURtle QUietly Ocean Island Sea Explorer = T-U-R-Q-U-O-I-S-E! (Remember Q is always followed by U!)',
      commonMistakes: ['Turquois', 'Turkoise', 'Turqoise'],
      rhymesWith: ['Poise', 'Noise', 'Joys']
    },
    color: {
      name: 'Turquoise',
      hex: '#40E0D0',
      rgb: 'rgb(64, 224, 208)',
      category: 'cool',
      colorMix: 'Cyan Blue (70%) + Sea Green (25%) + Pure White (5%)',
      funTrivia: 'Native American tribes consider turquoise a sacred stone that brings peace, courage, and good luck.',
      mood: 'Calm, refreshing, adventurous & creative'
    },
    funFacts: [
      'The word turquoise comes from the Old French word for "Turkish" because the stone was brought to Europe through Turkey.',
      'Robins (birds) lay eggs that are naturally turquoise blue!',
      'Turquoise changes color slightly if exposed to sunlight, oils, or perfume over many years.',
      'The mask of King Tutankhamun of Egypt was decorated with pure turquoise and gold.'
    ],
    didYouKnow: 'Turquoise is one of the oldest gemstones ever mined by humans, dating back over 6,000 years!',
    quiz: [
      {
        id: 'q1',
        question: 'Which letter ALWAYS follows the letter Q in the spelling of Turquoise?',
        options: ['O', 'U', 'I', 'E'],
        correctIndex: 1,
        explanation: 'Awesome! In English words like Turquoise, Queen, and Quick, Q is almost always paired with U!'
      },
      {
        id: 'q2',
        question: 'What two colors do you mix to create turquoise?',
        options: ['Red and Yellow', 'Blue and Green', 'Purple and Orange', 'Black and White'],
        correctIndex: 1,
        explanation: 'Spot on! Blue and Green blended together give you the turquoise marine tone.'
      },
      {
        id: 'q3',
        question: 'What animal lays naturally turquoise eggs?',
        options: ['Penguin', 'American Robin', 'Ostrich', 'Flamingo'],
        correctIndex: 1,
        explanation: 'Robin eggs are famously bright turquoise blue!'
      }
    ],
    relatedTopics: ['Magenta', 'Chameleon', 'Coral Reef', 'Rainbow'],
    tags: ['color', 'spelling', 'gemstone', 'nature', 'ocean']
  },
  {
    id: 'magenta',
    title: 'Magenta',
    category: 'Colors & Spellings',
    categoryEmoji: '🎨',
    shortSummary: 'An energetic extra-spectral color between red and purple that our brain creates!',
    fullExplanation: 'Magenta is a super special reddish-purple color. Here is a mind-bending secret: magenta is not in the rainbow spectrum! When our eyes see both red and blue light together without green in between, our brain invents "magenta" so we can see the complete color wheel. It is also one of the four key ink colors (CMYK) inside every color printer!',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'MAGENTA',
      letters: ['M', 'A', 'G', 'E', 'N', 'T', 'A'],
      syllables: ['Ma', 'gen', 'ta'],
      phonetic: 'muh-JEN-tuh',
      vowelCount: 3,
      consonantCount: 4,
      mnemonic: 'MAGic Elephant Never Tells Answers = M-A-G-E-N-T-A!',
      commonMistakes: ['Magentah', 'Majenta', 'Megenta'],
      rhymesWith: ['Polenta']
    },
    color: {
      name: 'Magenta',
      hex: '#FF00FF',
      rgb: 'rgb(255, 0, 255)',
      category: 'neon',
      colorMix: 'Red (50%) + Blue (50%) with zero green light',
      funTrivia: 'Magenta was named after the Battle of Magenta in Italy in 1859, the year the synthetic dye was invented.',
      mood: 'Electric, bold, enthusiastic & imaginative'
    },
    funFacts: [
      'In color printing (CMYK), the "M" stands for Magenta!',
      'Dragon fruit flesh and bougainvillea flower petals are famous natural magentas.',
      'Unlike red or violet, magenta does not have its own single wavelength of light.',
      'Astronomers found stars called "Brown Dwarfs" that emit magenta-colored infrared glow.'
    ],
    didYouKnow: 'Your eyes do not have a "magenta detector" receptor; your brain creates it by blending red and blue signals together!',
    quiz: [
      {
        id: 'mq1',
        question: 'What does the "M" in a color printer\'s CMYK cartridge stand for?',
        options: ['Maroon', 'Magenta', 'Mint', 'Metallic'],
        correctIndex: 1,
        explanation: 'Correct! CMYK stands for Cyan, Magenta, Yellow, and Key (Black).'
      },
      {
        id: 'mq2',
        question: 'How many vowels (A, E, I, O, U) are in the word MAGENTA?',
        options: ['2 vowels', '3 vowels', '4 vowels', '1 vowel'],
        correctIndex: 1,
        explanation: 'Great job! M-A-G-E-N-T-A has 3 vowels: A, E, and A!'
      }
    ],
    relatedTopics: ['Turquoise', 'Indigo', 'Prism', 'Rainbow'],
    tags: ['color', 'spelling', 'optics', 'brain', 'science']
  },
  {
    id: 'chameleon',
    title: 'Chameleon',
    category: 'Amazing Animals',
    categoryEmoji: '🦎',
    shortSummary: 'Master of disguise with 360-degree rotating eyes and color-shifting skin crystals.',
    fullExplanation: 'Chameleons are unique reptiles best known for changing the color of their skin. While many people think they change colors only to hide, they actually change colors to communicate feelings (like angry, relaxed, or ready to mate) and regulate their body temperature! They do this using tiny microscopic crystals under their skin that reflect different wavelengths of light.',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'CHAMELEON',
      letters: ['C', 'H', 'A', 'M', 'E', 'L', 'E', 'O', 'N'],
      syllables: ['Cha', 'me', 'le', 'on'],
      phonetic: 'kuh-MEE-lee-un',
      vowelCount: 4,
      consonantCount: 5,
      mnemonic: 'Notice that "CH" makes a "K" sound! Cool Hunter Animals Make Every Leaf Look Extra Orange Now!',
      commonMistakes: ['Cameleon', 'Chamelion', 'Chamelean'],
      rhymesWith: ['Gideon']
    },
    color: {
      name: 'Chameleon Emerald',
      hex: '#50C878',
      rgb: 'rgb(80, 200, 120)',
      category: 'nature',
      funTrivia: 'When excited or sunny, chameleons can shift from dull brown to blazing yellow, turquoise, and neon red!',
      mood: 'Adaptive, observant, colorful & swift'
    },
    funFacts: [
      'A chameleon\'s tongue can shoot out at 60 miles per hour in just 0.07 seconds!',
      'Their two eyes can move in two completely different directions at the same time to look all around without moving their head.',
      'Their feet look like tongs with two groups of opposed toes, perfect for gripping tree branches tightly.',
      'The smallest chameleon in the world, the Brookesia nana, is smaller than a fingernail!'
    ],
    didYouKnow: 'Chameleon color shifts are not caused by chemical pigments, but by shifting physical nanocrystals (structural coloration)!',
    quiz: [
      {
        id: 'cq1',
        question: 'What sound does the "CH" make in "Chameleon"?',
        options: ['"Ch" as in Cheese', '"K" as in Kangaroo', '"Sh" as in Shadow', '"S" as in Snake'],
        correctIndex: 1,
        explanation: 'Awesome phonics skill! The "CH" in Chameleon sounds like a hard "K" (kuh-MEE-lee-un).'
      },
      {
        id: 'cq2',
        question: 'Why do chameleons change colors most often?',
        options: ['Only when eating bugs', 'To show emotions and control body warmth', 'To scare birds only', 'To help them swim'],
        correctIndex: 1,
        explanation: 'Scientists discovered they change color primarily for communication and temperature control!'
      }
    ],
    relatedTopics: ['Axolotl', 'Bioluminescence', 'Turquoise', 'Cheetah'],
    tags: ['animal', 'reptile', 'spelling', 'color change', 'biology']
  },
  {
    id: 'axolotl',
    title: 'Axolotl',
    category: 'Amazing Animals',
    categoryEmoji: '🐾',
    shortSummary: 'The smiling water dragon salamander that can regrow its own limbs and organs!',
    fullExplanation: 'The axolotl (pronounced AK-suh-lot-ul) is a rare amphibian native to Lake Xochimilco near Mexico City. Unlike other salamanders that grow up and leave the water, the axolotl stays in its cute baby-like tadpole form with feathery pink external gills its whole life! Even more superhero-like: if an axolotl loses a leg, tail, or even part of its heart, it can regenerate it completely without scarring.',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'AXOLOTL',
      letters: ['A', 'X', 'O', 'L', 'O', 'T', 'L'],
      syllables: ['Ax', 'o', 'lotl'],
      phonetic: 'AK-suh-lot-ul (or ash-OH-lohtl in Aztec Nahuatl)',
      vowelCount: 3,
      consonantCount: 4,
      mnemonic: 'An X-ray Otter Loves One Tiny Lizard = A-X-O-L-O-T-L!',
      commonMistakes: ['Axolotol', 'Axlotl', 'Oxolotl'],
      rhymesWith: ['Bottle (approximate)']
    },
    color: {
      name: 'Axolotl Pink',
      hex: '#FFB6C1',
      rgb: 'rgb(255, 182, 193)',
      category: 'pastel',
      funTrivia: 'Leucistic axolotls have translucent pink-white skin and vibrant hot-pink feathery gills.',
      mood: 'Cute, gentle, restorative & curious'
    },
    funFacts: [
      'Axolotls are nearly 1,000 times more resistant to cancer than mammals.',
      'Their name comes from the Aztec god Xolotl, the god of fire and lightning who disguised himself as a water salamander.',
      'Axolotls communicate by making tiny clicking sounds in the water.',
      'Scientists around the world study axolotls to unlock secrets of human tissue healing.'
    ],
    didYouKnow: 'Axolotls never undergo metamorphosis into land creatures in nature—they are permanently aquatic teenagers!',
    quiz: [
      {
        id: 'aq1',
        question: 'What incredible superpower does the Axolotl have?',
        options: ['Shooting lasers', 'Regrowing lost limbs and organs', 'Flying in the air', 'Freezing water'],
        correctIndex: 1,
        explanation: 'They can regrow limbs, skin, heart tissue, and even parts of their brain!'
      },
      {
        id: 'aq2',
        question: 'Which letter comes second in the exact spelling of AXOLOTL?',
        options: ['S', 'C', 'X', 'Z'],
        correctIndex: 2,
        explanation: 'Correct! The letter "X" gives Axolotl its distinctive spelling and sound.'
      }
    ],
    relatedTopics: ['Chameleon', 'Bioluminescence', 'Coral Reef', 'Volcano'],
    tags: ['animal', 'amphibian', 'spelling', 'regeneration', 'superpower']
  },
  {
    id: 'jupiter',
    title: 'Jupiter',
    category: 'Cosmic Space',
    categoryEmoji: '🚀',
    shortSummary: 'The giant king of planets with a mega-storm larger than our entire Earth!',
    fullExplanation: 'Jupiter is the largest planet in our solar system—so massive that more than 1,300 Earths could fit inside it! It is a gas giant made mostly of hydrogen and helium gas, just like the Sun. Jupiter is famous for its "Great Red Spot," a roaring hurricane storm that has been spinning for hundreds of years. Jupiter also has 95 known moons, including Europa which might have a liquid ocean under its ice!',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'JUPITER',
      letters: ['J', 'U', 'P', 'I', 'T', 'E', 'R'],
      syllables: ['Ju', 'pi', 'ter'],
      phonetic: 'JOO-pih-ter',
      vowelCount: 3,
      consonantCount: 4,
      mnemonic: 'Giant Universe Planet In The Endless Realm = J-U-P-I-T-E-R!',
      commonMistakes: ['Jupitor', 'Jupeter', 'Jubiter'],
      rhymesWith: ['Arbiter']
    },
    color: {
      name: 'Jupiter Amber',
      hex: '#E5A65D',
      rgb: 'rgb(229, 166, 93)',
      category: 'warm',
      funTrivia: 'Jupiter displays swirling striped bands of caramel, cream, ochre, and deep crimson rust clouds.',
      mood: 'Majestic, cosmic, powerful & radiant'
    },
    funFacts: [
      'Jupiter rotates faster than any other planet: one day on Jupiter is only 10 hours long!',
      'Jupiter has a faint set of rings, discovered by NASA’s Voyager 1 spacecraft in 1979.',
      'Jupiter’s moon Ganymede is the biggest moon in our solar system—even bigger than the planet Mercury!',
      'Its immense gravity acts like a cosmic vacuum cleaner, pulling dangerous asteroids away from hitting Earth.'
    ],
    didYouKnow: 'Jupiter has 95 officially recognized moons, making it like a mini solar system of its own!',
    quiz: [
      {
        id: 'jq1',
        question: 'What is the famous Great Red Spot on Jupiter?',
        options: ['A giant volcano', 'A massive swirling hurricane storm', 'A red diamond lake', 'A crater from a meteor'],
        correctIndex: 1,
        explanation: 'The Great Red Spot is a monster storm bigger than planet Earth!'
      },
      {
        id: 'jq2',
        question: 'How many Earths could fit inside the planet Jupiter?',
        options: ['10 Earths', '100 Earths', 'Over 1,300 Earths', '50,000 Earths'],
        correctIndex: 2,
        explanation: 'Jupiter is enormous—over 1,300 Earths fit inside its volume!'
      }
    ],
    relatedTopics: ['Saturn', 'Black Hole', 'Rainbow', 'Volcano'],
    tags: ['space', 'planet', 'astronomy', 'spelling', 'gas giant']
  },
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    category: 'Super Science',
    categoryEmoji: '🔬',
    shortSummary: 'The plant recipe that turns sunshine, water, and air into delicious sugar and fresh oxygen.',
    fullExplanation: 'Photosynthesis is the wondrous chemical process plants, trees, and green algae use to make their own food! The word comes from Greek: "Photo" means light, and "Synthesis" means putting things together. Green leaves contain tiny kitchens called chloroplasts filled with chlorophyll (which gives plants their green color). They catch sunlight, suck in carbon dioxide from the air and water from roots, and bake sugar (glucose) while puffing out clean oxygen for humans and animals to breathe!',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'PHOTOSYNTHESIS',
      letters: ['P', 'H', 'O', 'T', 'O', 'S', 'Y', 'N', 'T', 'H', 'E', 'S', 'I', 'S'],
      syllables: ['Pho', 'to', 'syn', 'the', 'sis'],
      phonetic: 'foh-toh-SIN-thuh-sis',
      vowelCount: 5,
      consonantCount: 9,
      mnemonic: 'Break it into 2 chunks: PHOTO (light) + SYNTHESIS (putting together) = PHOTOSYNTHESIS!',
      commonMistakes: ['Photosinthesis', 'Fotocinthesis', 'Photosynthesys'],
      rhymesWith: ['Hypothesis (meter)']
    },
    color: {
      name: 'Chlorophyll Green',
      hex: '#228B22',
      rgb: 'rgb(34, 139, 34)',
      category: 'nature',
      funTrivia: 'Chlorophyll looks green because it absorbs red and blue light to power photosynthesis and reflects green light back to our eyes.',
      mood: 'Alive, vibrant, refreshing & nourishing'
    },
    funFacts: [
      'More than 50% of the world’s oxygen is actually produced by tiny ocean phytoplankton, not land trees!',
      'Without photosynthesis, Earth would have no breathable oxygen and no plant foods.',
      'Some sea slugs eat algae and store chloroplasts in their skin, allowing the slugs to photosynthesize like leaves!',
      'During fall, trees stop producing chlorophyll, revealing the hidden yellow, orange, and red colors in leaves.'
    ],
    didYouKnow: 'Plants "breathe in" the carbon dioxide we exhale and "breathe out" the oxygen we need to live—a perfect friendship!',
    quiz: [
      {
        id: 'pq1',
        question: 'What green pigment inside leaves captures sunlight for photosynthesis?',
        options: ['Melanin', 'Chlorophyll', 'Hemoglobin', 'Keratin'],
        correctIndex: 1,
        explanation: 'Chlorophyll is the green solar panel inside plant cells!'
      },
      {
        id: 'pq2',
        question: 'What gas do plants release into the air for us to breathe?',
        options: ['Helium', 'Carbon Dioxide', 'Oxygen', 'Nitrogen'],
        correctIndex: 2,
        explanation: 'Yes! Plants give us fresh oxygen (O2) while making their food.'
      }
    ],
    relatedTopics: ['Rainbow', 'Coral Reef', 'Turquoise', 'Chameleon'],
    tags: ['science', 'plants', 'biology', 'spelling', 'nature', 'sunlight']
  },
  {
    id: 'indigo',
    title: 'Indigo',
    category: 'Colors & Spellings',
    categoryEmoji: '🎨',
    shortSummary: 'The deep mystery blue-violet between blue and violet in Newton\'s rainbow.',
    fullExplanation: 'Indigo is a rich, midnight shade of deep blue with a soft purple undertone. Sir Isaac Newton added indigo to his famous 7-color rainbow (ROYGBIV) because he loved the mystical number seven, just like the 7 musical notes! For centuries, natural indigo dye was made from the leaves of the Indigofera plant and was so valuable it was traded like gold to dye royal robes and classic blue denim jeans.',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'INDIGO',
      letters: ['I', 'N', 'D', 'I', 'G', 'O'],
      syllables: ['In', 'di', 'go'],
      phonetic: 'IN-dih-goh',
      vowelCount: 3,
      consonantCount: 3,
      mnemonic: 'In Nature Deep Inky Glowing Ocean = I-N-D-I-G-O! (Notice it ends with the letter GO!)',
      commonMistakes: ['Endigo', 'Indigoe', 'Indago'],
      rhymesWith: ['Windigo']
    },
    color: {
      name: 'Indigo',
      hex: '#4B0082',
      rgb: 'rgb(75, 0, 130)',
      category: 'cool',
      colorMix: 'Deep Navy Blue (75%) + Violet Purple (25%)',
      funTrivia: 'Your classic blue jeans get their authentic color from indigo dye that slowly fades with washing.',
      mood: 'Wise, thoughtful, night sky & peaceful'
    },
    funFacts: [
      'Indigo is the "I" in ROYGBIV (Red, Orange, Yellow, Green, Blue, Indigo, Violet).',
      'The Indigo Bunting is a brilliant songbird that glows deep electric indigo blue when sunlight hits its feathers.',
      'In ancient India, indigo was called "Nila," which means dark blue.',
      'Indigo plant dye was once known as "Blue Gold" due to its high value.'
    ],
    didYouKnow: 'Indigo is one of the oldest dyes used for textile dyeing and printing, going back over 4,000 years in the Indus Valley!',
    quiz: [
      {
        id: 'iq1',
        question: 'Which letter of the rainbow acronym ROYGBIV stands for Indigo?',
        options: ['R', 'O', 'I', 'V'],
        correctIndex: 2,
        explanation: 'Yes! R-O-Y-G-B-I-V (I = Indigo) stands right between Blue and Violet.'
      },
      {
        id: 'iq2',
        question: 'What famous everyday clothing item is traditionally colored with indigo dye?',
        options: ['Yellow Raincoats', 'Blue Jeans', 'White Socks', 'Red Caps'],
        correctIndex: 1,
        explanation: 'Blue denim jeans are dyed with indigo!'
      }
    ],
    relatedTopics: ['Turquoise', 'Magenta', 'Rainbow', 'Jupiter'],
    tags: ['color', 'spelling', 'rainbow', 'roygbiv', 'art']
  },
  {
    id: 'volcano',
    title: 'Volcano',
    category: 'Super Science',
    categoryEmoji: '🌋',
    shortSummary: 'A mountain with an open vent to Earth\'s fiery melted core that shoots lava and ash.',
    fullExplanation: 'A volcano is a vent or chimney in the Earth’s crust through which molten rock (magma), volcanic ash, and hot gases escape. When molten rock is underground, it is called magma; as soon as it bursts onto the surface, it is called lava! Volcanic eruptions create new islands (like Hawaii) and enrich soil with minerals that help plants grow super strong.',
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: 'VOLCANO',
      letters: ['V', 'O', 'L', 'C', 'A', 'N', 'O'],
      syllables: ['Vol', 'ca', 'no'],
      phonetic: 'vahl-KAY-noh',
      vowelCount: 3,
      consonantCount: 4,
      mnemonic: 'Vigorous Orange Lava Creates A New Output = V-O-L-C-A-N-O! (Plural can be spelled Volcanoes or Volcanos)',
      commonMistakes: ['Volkano', 'Valcano', 'Volcanoo'],
      rhymesWith: ['Piano (approximate)', 'Tornado']
    },
    color: {
      name: 'Molten Lava Red',
      hex: '#FF4500',
      rgb: 'rgb(255, 69, 0)',
      category: 'warm',
      funTrivia: 'Fresh glowing lava can reach temperatures up to 2,200 degrees Fahrenheit (1,200 degrees Celsius)!',
      mood: 'Fiery, powerful, tectonic & energetic'
    },
    funFacts: [
      'The word volcano comes from "Vulcan," the Roman god of fire and metalworking.',
      'Olympus Mons on Mars is the biggest volcano in the solar system—three times taller than Mount Everest!',
      'There are about 1,500 active volcanoes on land across Earth, with many more hidden deep under the ocean.',
      'Pumice is a volcanic rock that is so full of air bubbles that it can float on water!'
    ],
    didYouKnow: 'The "Ring of Fire" in the Pacific Ocean is home to over 75% of all the active volcanoes on planet Earth!',
    quiz: [
      {
        id: 'vq1',
        question: 'What is melted rock called once it erupts onto the Earth\'s surface?',
        options: ['Magma', 'Lava', 'Granite', 'Mud'],
        correctIndex: 1,
        explanation: 'Spot on! Magma is underground, and Lava is on the surface.'
      },
      {
        id: 'vq2',
        question: 'Which volcanic rock has so many air holes that it can float on water?',
        options: ['Obsidian', 'Basalt', 'Pumice', 'Marble'],
        correctIndex: 2,
        explanation: 'Pumice stone floats because it is packed with trapped gas bubbles!'
      }
    ],
    relatedTopics: ['Jupiter', 'Photosynthesis', 'Axolotl', 'Chameleon'],
    tags: ['earth', 'geology', 'spelling', 'fire', 'lava', 'mountain']
  }
];

export const COLOR_SPELL_LIST = [
  { name: 'Red', hex: '#EF4444', syllables: ['Red'], mnemonic: 'Rose Evolving Daily', mix: 'Primary Color' },
  { name: 'Orange', hex: '#F97316', syllables: ['Or', 'ange'], mnemonic: 'Only Round Apples Never Grow Everywhere', mix: 'Red + Yellow' },
  { name: 'Yellow', hex: '#EAB308', syllables: ['Yel', 'low'], mnemonic: 'Young Energetic Lemons Love Ocean Warmth', mix: 'Primary Color' },
  { name: 'Green', hex: '#22C55E', syllables: ['Green'], mnemonic: 'Giant Raindrops Encourage Every Nature', mix: 'Blue + Yellow' },
  { name: 'Blue', hex: '#3B82F6', syllables: ['Blue'], mnemonic: 'Bright Light Underneath Earth', mix: 'Primary Color' },
  { name: 'Indigo', hex: '#4B0082', syllables: ['In', 'di', 'go'], mnemonic: 'In Nature Deep Inky Glowing Ocean', mix: 'Navy + Violet' },
  { name: 'Violet', hex: '#8B5CF6', syllables: ['Vi', 'o', 'let'], mnemonic: 'Vibrant Insects Over Leaves Eat Treats', mix: 'Red + Blue' },
  { name: 'Turquoise', hex: '#40E0D0', syllables: ['Tur', 'quoise'], mnemonic: 'Turtle Quietly Ocean Island Sea Explorer', mix: 'Cyan + Sea Green' },
  { name: 'Magenta', hex: '#FF00FF', syllables: ['Ma', 'gen', 'ta'], mnemonic: 'Magic Elephant Never Tells Answers', mix: 'Red + Blue' },
  { name: 'Amber', hex: '#F59E0B', syllables: ['Am', 'ber'], mnemonic: 'Ancient Minerals Brighten Every Room', mix: 'Golden Orange + Yellow' },
  { name: 'Crimson', hex: '#DC2626', syllables: ['Crim', 'son'], mnemonic: 'Crown Rubies In Majestic Shining Orbit Now', mix: 'Deep Red + Ruby' },
  { name: 'Chartreuse', hex: '#7FFF00', syllables: ['Char', 'treuse'], mnemonic: 'Catching Happy Apples Reaching Through Radiant Evergreen Under Sunny Earth', mix: 'Bright Yellow + Lime Green' },
  { name: 'Teal', hex: '#0D9488', syllables: ['Teal'], mnemonic: 'Tropical Emerald Aquamarine Lagoon', mix: 'Deep Cyan + Forest Green' },
  { name: 'Lavender', hex: '#A78BFA', syllables: ['Lav', 'en', 'der'], mnemonic: 'Lovely Aromatic Violet Flowers Danced Every Rain', mix: 'Soft Violet + White' },
  { name: 'Coral', hex: '#FB7185', syllables: ['Cor', 'al'], mnemonic: 'Colorful Ocean Reefs Always Live', mix: 'Pink + Peach Orange' }
];

export const EXPLORATION_CATEGORIES = [
  { id: 'all', name: 'All Sparks', emoji: '✨', bg: 'from-amber-400 to-orange-500' },
  { id: 'colors', name: 'Colors & Spellings', emoji: '🎨', bg: 'from-fuchsia-500 to-pink-500' },
  { id: 'animals', name: 'Amazing Animals', emoji: '🐾', bg: 'from-emerald-400 to-teal-600' },
  { id: 'space', name: 'Cosmic Space', emoji: '🚀', bg: 'from-indigo-500 to-purple-700' },
  { id: 'science', name: 'Super Science', emoji: '🔬', bg: 'from-cyan-400 to-blue-600' },
  { id: 'history', name: 'Epic History', emoji: '🏰', bg: 'from-amber-500 to-yellow-600' },
  { id: 'inventions', name: 'Cool Inventions', emoji: '💡', bg: 'from-rose-500 to-red-600' }
];
