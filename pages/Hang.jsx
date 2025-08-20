"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Default word list for single player
const WORDS = [
  // Technology & Programming (30)
  { word: "javascript", hint: "A popular programming language for the web" },
  { word: "python", hint: "A versatile programming language named after a snake" },
  { word: "react", hint: "A JavaScript library for building UIs" },
  { word: "computer", hint: "Electronic device for processing data" },
  { word: "algorithm", hint: "Step-by-step procedure for solving problems" },
  { word: "database", hint: "Organized collection of data" },
  { word: "software", hint: "Computer programs and applications" },
  { word: "hardware", hint: "Physical components of a computer" },
  { word: "internet", hint: "Global network connecting computers" },
  { word: "website", hint: "Collection of web pages on the internet" },
  { word: "browser", hint: "Software for accessing websites" },
  { word: "keyboard", hint: "Input device with letters and numbers" },
  { word: "monitor", hint: "Display screen for computers" },
  { word: "processor", hint: "The brain of a computer" },
  { word: "memory", hint: "Where computers store data temporarily" },
  { word: "smartphone", hint: "Portable device combining phone and computer" },
  { word: "application", hint: "Software program designed for end users" },
  { word: "debugging", hint: "Process of finding and fixing code errors" },
  { word: "framework", hint: "Pre-written code library for development" },
  { word: "server", hint: "Computer that provides services to other computers" },
  { word: "network", hint: "Connected group of computers" },
  { word: "encryption", hint: "Process of encoding data for security" },
  { word: "firewall", hint: "Security system that blocks unauthorized access" },
  { word: "backup", hint: "Copy of data stored for safety" },
  { word: "coding", hint: "Writing instructions for computers" },
  { word: "download", hint: "Transfer data from internet to device" },
  { word: "upload", hint: "Send data from device to internet" },
  { word: "wireless", hint: "Technology that doesn't require cables" },
  { word: "bluetooth", hint: "Short-range wireless communication technology" },
  { word: "virtual", hint: "Existing in computer simulation, not physically" },

  // Animals (40)
  { word: "elephant", hint: "The largest land animal" },
  { word: "giraffe", hint: "Tallest animal with a long neck" },
  { word: "penguin", hint: "Flightless bird that lives in cold climates" },
  { word: "kangaroo", hint: "Australian animal that hops and has a pouch" },
  { word: "dolphin", hint: "Intelligent marine mammal" },
  { word: "tiger", hint: "Large striped cat found in Asia" },
  { word: "butterfly", hint: "Colorful insect with delicate wings" },
  { word: "octopus", hint: "Sea creature with eight arms" },
  { word: "cheetah", hint: "Fastest land animal" },
  { word: "zebra", hint: "African animal with black and white stripes" },
  { word: "rhinoceros", hint: "Large animal with a horn on its nose" },
  { word: "crocodile", hint: "Large reptile found in rivers" },
  { word: "peacock", hint: "Bird with beautiful colorful tail feathers" },
  { word: "flamingo", hint: "Pink bird that stands on one leg" },
  { word: "hamster", hint: "Small furry pet that runs on wheels" },
  { word: "squirrel", hint: "Small animal that collects nuts" },
  { word: "raccoon", hint: "Masked animal known for getting into trash" },
  { word: "koala", hint: "Australian marsupial that eats eucalyptus" },
  { word: "panda", hint: "Black and white bear from China" },
  { word: "llama", hint: "South American animal related to camels" },
  { word: "chameleon", hint: "Lizard that changes colors" },
  { word: "seahorse", hint: "Small marine creature shaped like a horse" },
  { word: "jellyfish", hint: "Transparent sea creature with tentacles" },
  { word: "starfish", hint: "Star-shaped sea creature" },
  { word: "walrus", hint: "Large marine mammal with tusks" },
  { word: "hedgehog", hint: "Small spiny mammal" },
  { word: "platypus", hint: "Unusual mammal that lays eggs" },
  { word: "iguana", hint: "Large tropical lizard" },
  { word: "mongoose", hint: "Small carnivorous mammal" },
  { word: "toucan", hint: "Tropical bird with a large colorful beak" },
  { word: "parrot", hint: "Colorful bird that can mimic speech" },
  { word: "eagle", hint: "Large bird of prey with keen eyesight" },
  { word: "owl", hint: "Nocturnal bird associated with wisdom" },
  { word: "falcon", hint: "Fast bird of prey used in hunting" },
  { word: "swan", hint: "Graceful white water bird" },
  { word: "pelican", hint: "Large water bird with a pouch" },
  { word: "woodpecker", hint: "Bird that pecks holes in trees" },
  { word: "cardinal", hint: "Bright red songbird" },
  { word: "hummingbird", hint: "Tiny bird that hovers while feeding" },
  { word: "ostrich", hint: "Largest flightless bird" },

  // Geography & Places (35)
  { word: "pyramid", hint: "Famous ancient structures in Egypt" },
  { word: "mountain", hint: "Large natural elevation of land" },
  { word: "ocean", hint: "Large body of salt water" },
  { word: "desert", hint: "Dry, sandy region with little rainfall" },
  { word: "forest", hint: "Large area covered with trees" },
  { word: "volcano", hint: "A mountain that erupts with lava" },
  { word: "island", hint: "Land completely surrounded by water" },
  { word: "continent", hint: "Large landmass on Earth" },
  { word: "equator", hint: "Imaginary line around Earth's middle" },
  { word: "antarctica", hint: "The coldest continent" },
  { word: "australia", hint: "Island continent and country" },
  { word: "amazon", hint: "World's largest rainforest" },
  { word: "sahara", hint: "World's largest hot desert" },
  { word: "everest", hint: "World's highest mountain peak" },
  { word: "pacific", hint: "World's largest ocean" },
  { word: "atlantic", hint: "Ocean between Europe and America" },
  { word: "mediterranean", hint: "Sea surrounded by Europe, Asia, and Africa" },
  { word: "himalaya", hint: "Mountain range in Asia" },
  { word: "andes", hint: "Mountain range in South America" },
  { word: "nile", hint: "World's longest river" },
  { word: "mississippi", hint: "Major river in North America" },
  { word: "ganges", hint: "Sacred river in India" },
  { word: "canyon", hint: "Deep valley with steep sides" },
  { word: "glacier", hint: "Large mass of ice that moves slowly" },
  { word: "waterfall", hint: "Water falling from a height" },
  { word: "prairie", hint: "Large area of flat grassland" },
  { word: "tundra", hint: "Cold, treeless region" },
  { word: "rainforest", hint: "Dense forest with high rainfall" },
  { word: "savanna", hint: "Tropical grassland with scattered trees" },
  { word: "archipelago", hint: "Chain or group of islands" },
  { word: "peninsula", hint: "Land surrounded by water on three sides" },
  { word: "fjord", hint: "Narrow inlet of sea between cliffs" },
  { word: "geyser", hint: "Hot spring that erupts water" },
  { word: "oasis", hint: "Fertile spot in a desert" },
  { word: "delta", hint: "Triangular land where river meets sea" },

  // Science & Nature (35)
  { word: "oxygen", hint: "Gas essential for breathing" },
  { word: "gravity", hint: "Force that pulls objects toward Earth" },
  { word: "photosynthesis", hint: "Process plants use to make food from sunlight" },
  { word: "molecule", hint: "Smallest unit of a chemical compound" },
  { word: "telescope", hint: "Instrument for observing distant objects" },
  { word: "microscope", hint: "Instrument for viewing very small objects" },
  { word: "laboratory", hint: "Place where scientific experiments are conducted" },
  { word: "experiment", hint: "Scientific test to prove or disprove a theory" },
  { word: "hypothesis", hint: "Educated guess in scientific method" },
  { word: "bacteria", hint: "Microscopic single-celled organisms" },
  { word: "vitamin", hint: "Nutrients essential for good health" },
  { word: "protein", hint: "Essential nutrients for building muscles" },
  { word: "calcium", hint: "Mineral important for strong bones" },
  { word: "chlorophyll", hint: "Green pigment in plants" },
  { word: "evolution", hint: "Process of gradual change over time" },
  { word: "genetics", hint: "Study of heredity and genes" },
  { word: "chromosome", hint: "Structure containing genetic information" },
  { word: "ecosystem", hint: "Community of living organisms" },
  { word: "biodiversity", hint: "Variety of life in ecosystems" },
  { word: "renewable", hint: "Energy source that doesn't run out" },
  { word: "fossil", hint: "Remains of ancient organisms in rock" },
  { word: "carbon", hint: "Chemical element essential for life" },
  { word: "hydrogen", hint: "Lightest and most abundant element" },
  { word: "nitrogen", hint: "Gas making up most of Earth's atmosphere" },
  { word: "earthquake", hint: "Sudden shaking of the ground" },
  { word: "tsunami", hint: "Large ocean wave caused by earthquake" },
  { word: "hurricane", hint: "Powerful tropical storm" },
  { word: "tornado", hint: "Violent rotating wind storm" },
  { word: "lightning", hint: "Electrical discharge during storms" },
  { word: "thunder", hint: "Sound produced by lightning" },
  { word: "rainbow", hint: "Arc of colors in the sky after rain" },
  { word: "aurora", hint: "Natural light display in polar skies" },
  { word: "meteor", hint: "Space rock burning up in atmosphere" },
  { word: "asteroid", hint: "Rocky object orbiting the sun" },
  { word: "comet", hint: "Icy object with a glowing tail" },

  // Countries & Cities (30)
  { word: "india", hint: "A country in South Asia" },
  { word: "japan", hint: "Island nation in East Asia" },
  { word: "brazil", hint: "Largest country in South America" },
  { word: "egypt", hint: "Country known for pyramids" },
  { word: "france", hint: "European country famous for the Eiffel Tower" },
  { word: "germany", hint: "European country known for engineering" },
  { word: "italy", hint: "Boot-shaped European country" },
  { word: "spain", hint: "European country known for flamenco" },
  { word: "russia", hint: "Largest country in the world" },
  { word: "china", hint: "Most populous country in the world" },
  { word: "canada", hint: "Second largest country by land area" },
  { word: "mexico", hint: "Country south of the United States" },
  { word: "argentina", hint: "South American country famous for tango" },
  { word: "nigeria", hint: "Most populous country in Africa" },
  { word: "thailand", hint: "Southeast Asian country formerly called Siam" },
  { word: "turkey", hint: "Country spanning Europe and Asia" },
  { word: "norway", hint: "Scandinavian country known for fjords" },
  { word: "sweden", hint: "Scandinavian country known for IKEA" },
  { word: "london", hint: "Capital city of England" },
  { word: "paris", hint: "Capital city of France" },
  { word: "tokyo", hint: "Capital city of Japan" },
  { word: "moscow", hint: "Capital city of Russia" },
  { word: "beijing", hint: "Capital city of China" },
  { word: "cairo", hint: "Capital city of Egypt" },
  { word: "sydney", hint: "Australian city with famous opera house" },
  { word: "dubai", hint: "City in UAE known for tall buildings" },
  { word: "venice", hint: "Italian city built on water" },
  { word: "amsterdam", hint: "Dutch city famous for canals" },
  { word: "barcelona", hint: "Spanish city known for Gaudi architecture" },
  { word: "istanbul", hint: "Turkish city connecting Europe and Asia" },

  // Food & Drinks (25)
  { word: "chocolate", hint: "Sweet treat made from cocoa beans" },
  { word: "pizza", hint: "Italian dish with toppings on bread" },
  { word: "sandwich", hint: "Food between two pieces of bread" },
  { word: "spaghetti", hint: "Long thin Italian pasta" },
  { word: "hamburger", hint: "Ground meat patty in a bun" },
  { word: "coffee", hint: "Popular caffeinated beverage" },
  { word: "orange", hint: "Citrus fruit rich in vitamin C" },
  { word: "banana", hint: "Yellow curved tropical fruit" },
  { word: "strawberry", hint: "Red berry with seeds on outside" },
  { word: "pineapple", hint: "Tropical fruit with spiky skin" },
  { word: "watermelon", hint: "Large green fruit with red flesh" },
  { word: "avocado", hint: "Green fruit used in guacamole" },
  { word: "broccoli", hint: "Green vegetable that looks like a tree" },
  { word: "carrot", hint: "Orange root vegetable" },
  { word: "potato", hint: "Starchy vegetable used for fries" },
  { word: "tomato", hint: "Red fruit often used as vegetable" },
  { word: "cheese", hint: "Dairy product made from milk" },
  { word: "yogurt", hint: "Fermented dairy product" },
  { word: "honey", hint: "Sweet substance made by bees" },
  { word: "bread", hint: "Staple food made from flour" },
  { word: "rice", hint: "Staple grain eaten worldwide" },
  { word: "pasta", hint: "Italian food made from wheat" },
  { word: "soup", hint: "Liquid dish often served hot" },
  { word: "salad", hint: "Dish made primarily of raw vegetables" },
  { word: "cookie", hint: "Sweet baked treat" },

  // Sports & Games (25)
  { word: "hangman", hint: "The name of the game you're playing" },
  { word: "football", hint: "Popular sport played with feet" },
  { word: "basketball", hint: "Sport played with hoops and bouncing ball" },
  { word: "tennis", hint: "Racket sport played on a court" },
  { word: "swimming", hint: "Sport performed in water" },
  { word: "cycling", hint: "Sport using a bicycle" },
  { word: "marathon", hint: "Long-distance running race" },
  { word: "Olympics", hint: "International sporting competition" },
  { word: "chess", hint: "Strategic board game with kings and queens" },
  { word: "checkers", hint: "Board game played on checkered board" },
  { word: "poker", hint: "Card game involving betting" },
  { word: "baseball", hint: "American sport played with bat and ball" },
  { word: "cricket", hint: "Sport popular in England and India" },
  { word: "hockey", hint: "Sport played with sticks and puck" },
  { word: "golf", hint: "Sport where you hit ball into holes" },
  { word: "boxing", hint: "Combat sport with gloves" },
  { word: "wrestling", hint: "Combat sport involving grappling" },
  { word: "volleyball", hint: "Sport played with net and spiking" },
  { word: "badminton", hint: "Racket sport with shuttlecock" },
  { word: "archery", hint: "Sport using bow and arrows" },
  { word: "bowling", hint: "Sport where you knock down pins" },
  { word: "skiing", hint: "Winter sport on snowy slopes" },
  { word: "surfing", hint: "Water sport riding ocean waves" },
  { word: "yoga", hint: "Physical and mental practice from India" },
  { word: "karate", hint: "Martial art from Japan" },

  // Music & Arts (25)
  { word: "guitar", hint: "A six-string musical instrument" },
  { word: "piano", hint: "Keyboard instrument with black and white keys" },
  { word: "violin", hint: "String instrument played with a bow" },
  { word: "drums", hint: "Percussion instruments you hit with sticks" },
  { word: "trumpet", hint: "Brass instrument with valves" },
  { word: "saxophone", hint: "Wind instrument popular in jazz" },
  { word: "flute", hint: "Wind instrument you blow across" },
  { word: "orchestra", hint: "Large group of musicians playing together" },
  { word: "symphony", hint: "Long musical composition for orchestra" },
  { word: "opera", hint: "Musical drama with singing" },
  { word: "ballet", hint: "Classical dance form" },
  { word: "theater", hint: "Building where plays are performed" },
  { word: "painting", hint: "Art created with pigments on canvas" },
  { word: "sculpture", hint: "Three-dimensional artwork" },
  { word: "photography", hint: "Art of taking pictures" },
  { word: "museum", hint: "Building that displays art or artifacts" },
  { word: "gallery", hint: "Place where art is displayed" },
  { word: "concert", hint: "Live musical performance" },
  { word: "festival", hint: "Celebration with music and activities" },
  { word: "melody", hint: "Sequence of musical notes" },
  { word: "rhythm", hint: "Pattern of beats in music" },
  { word: "harmony", hint: "Combination of different musical notes" },
  { word: "chorus", hint: "Repeated part of a song" },
  { word: "microphone", hint: "Device used to amplify voice" },
  { word: "amplifier", hint: "Device that makes sound louder" },

  // Transportation & Vehicles (25)
  { word: "airplane", hint: "Flying vehicle with wings" },
  { word: "helicopter", hint: "Aircraft with rotating blades" },
  { word: "bicycle", hint: "Two-wheeled vehicle powered by pedaling" },
  { word: "motorcycle", hint: "Two-wheeled motor vehicle" },
  { word: "automobile", hint: "Four-wheeled motor vehicle" },
  { word: "train", hint: "Vehicle that runs on railroad tracks" },
  { word: "subway", hint: "Underground train system" },
  { word: "bus", hint: "Large vehicle for public transportation" },
  { word: "taxi", hint: "Vehicle you hire for short trips" },
  { word: "truck", hint: "Large vehicle for carrying cargo" },
  { word: "ship", hint: "Large vessel for traveling on water" },
  { word: "boat", hint: "Small vessel for traveling on water" },
  { word: "yacht", hint: "Luxury sailing or motor vessel" },
  { word: "canoe", hint: "Small narrow boat paddled by hand" },
  { word: "rocket", hint: "Vehicle designed for space travel" },
  { word: "satellite", hint: "Object orbiting planets, natural or artificial" },
  { word: "parachute", hint: "Device used to slow down falling" },
  { word: "escalator", hint: "Moving staircase" },
  { word: "elevator", hint: "Device for moving between floors" },
  { word: "bridge", hint: "Structure built over water or valleys" },
  { word: "tunnel", hint: "Underground passage" },
  { word: "highway", hint: "Major road for fast travel" },
  { word: "airport", hint: "Place where airplanes take off and land" },
  { word: "station", hint: "Place where trains or buses stop" },
  { word: "garage", hint: "Building for storing vehicles" },

  // Household Items (20)
  { word: "television", hint: "Electronic device for watching shows" },
  { word: "refrigerator", hint: "Appliance for keeping food cold" },
  { word: "microwave", hint: "Appliance for heating food quickly" },
  { word: "dishwasher", hint: "Machine that cleans dishes" },
  { word: "vacuum", hint: "Machine for cleaning floors" },
  { word: "toaster", hint: "Appliance for browning bread" },
  { word: "blender", hint: "Kitchen appliance for mixing liquids" },
  { word: "lamp", hint: "Device that provides artificial light" },
  { word: "pillow", hint: "Soft cushion for resting head" },
  { word: "blanket", hint: "Covering used for warmth while sleeping" },
  { word: "curtain", hint: "Fabric hanging at windows" },
  { word: "mirror", hint: "Reflective surface for seeing yourself" },
  { word: "clock", hint: "Device for telling time" },
  { word: "calendar", hint: "Chart showing days, weeks, and months" },
  { word: "telephone", hint: "Device for making voice calls" },
  { word: "doorbell", hint: "Device that rings when someone visits" },
  { word: "mailbox", hint: "Container for receiving letters" },
  { word: "umbrella", hint: "Portable shade for rain protection" },
  { word: "scissors", hint: "Tool with two blades for cutting" },
  { word: "hammer", hint: "Tool for hitting nails" },

  // Professions (20)
  { word: "doctor", hint: "Medical professional who treats patients" },
  { word: "teacher", hint: "Person who educates students" },
  { word: "engineer", hint: "Professional who designs and builds things" },
  { word: "lawyer", hint: "Legal professional who represents clients" },
  { word: "chef", hint: "Professional cook in restaurants" },
  { word: "pilot", hint: "Person who flies aircraft" },
  { word: "nurse", hint: "Healthcare worker who cares for patients" },
  { word: "firefighter", hint: "Person who extinguishes fires" },
  { word: "police", hint: "Law enforcement officer" },
  { word: "artist", hint: "Person who creates visual art" },
  { word: "musician", hint: "Person who plays musical instruments" },
  { word: "writer", hint: "Person who creates written content" },
  { word: "photographer", hint: "Person who takes professional pictures" },
  { word: "mechanic", hint: "Person who repairs vehicles" },
  { word: "carpenter", hint: "Person who works with wood" },
  { word: "dentist", hint: "Medical professional who treats teeth" },
  { word: "veterinarian", hint: "Doctor who treats animals" },
  { word: "librarian", hint: "Person who works in a library" },
  { word: "journalist", hint: "Person who reports news" },
  { word: "scientist", hint: "Person who conducts research and experiments" }
];

const MAX_WRONG = 6

export default function HangmanGame() {
  const [mode, setMode] = useState("single")
  const [secretWord, setSecretWord] = useState(null)
  const [hint, setHint] = useState("")
  const [guessedLetters, setGuessedLetters] = useState([])
  const [wrongGuesses, setWrongGuesses] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [winner, setWinner] = useState(null)
  const [playerTurn, setPlayerTurn] = useState(1)
  const [scores, setScores] = useState({ p1: 0, p2: 0 })
  const [inputWord, setInputWord] = useState("")
  const [inputHint, setInputHint] = useState("")
  const [bulletAnimation, setBulletAnimation] = useState(false)

  // Pick random word for single mode
  useEffect(() => {
    if (mode === "single") {
      const choice = WORDS[Math.floor(Math.random() * WORDS.length)]
      setSecretWord(choice.word)
      setHint(choice.hint)
    }
  }, [mode])

  const handleGuess = (letter) => {
    if (gameOver || guessedLetters.includes(letter)) return

    setGuessedLetters([...guessedLetters, letter])

    if (!secretWord.includes(letter)) {
      setBulletAnimation(true)
      setTimeout(() => setBulletAnimation(false), 1000)

      const newWrong = wrongGuesses + 1
      setWrongGuesses(newWrong)
      if (newWrong >= MAX_WRONG) {
        setGameOver(true)
        setWinner("shooter")
        if (mode === "multi") updateScore("shooter")
      }
    } else {
      // Check if all letters guessed
      const allGuessed = secretWord.split("").every((ch) => guessedLetters.includes(ch) || ch === letter)
      if (allGuessed) {
        setGameOver(true)
        setWinner("guesser")
        if (mode === "multi") updateScore("guesser")
      }
    }
  }

  const updateScore = (winType) => {
    if (winType === "guesser") {
      setScores({ ...scores, [playerTurn === 1 ? "p2" : "p1"]: scores[playerTurn === 1 ? "p2" : "p1"] + 1 })
    } else {
      setScores({ ...scores, [playerTurn === 1 ? "p1" : "p2"]: scores[playerTurn === 1 ? "p1" : "p2"] + 1 })
    }
  }

  const startMultiplayerRound = () => {
    if (!inputWord.trim()) return
    setSecretWord(inputWord.toLowerCase())
    setHint(inputHint)
    setInputWord("")
    setInputHint("")
    setGuessedLetters([])
    setWrongGuesses(0)
    setGameOver(false)
    setWinner(null)
  }

  const resetGame = () => {
    if (mode === "single") {
      const choice = WORDS[Math.floor(Math.random() * WORDS.length)]
      setSecretWord(choice.word)
      setHint(choice.hint)
    }
    setGuessedLetters([])
    setWrongGuesses(0)
    setGameOver(false)
    setWinner(null)
  }

  const switchTurn = () => {
    setPlayerTurn(playerTurn === 1 ? 2 : 1)
    setSecretWord(null)
    setHint("")
    setGuessedLetters([])
    setWrongGuesses(0)
    setGameOver(false)
    setWinner(null)
  }

  const HealthBar = () => {
    const healthPercentage = ((MAX_WRONG - wrongGuesses) / MAX_WRONG) * 100
    const getHealthColor = () => {
      if (healthPercentage > 66) return "from-green-500 to-green-400"
      if (healthPercentage > 33) return "from-yellow-500 to-orange-400"
      return "from-red-500 to-red-400"
    }

    return (
      <div className="w-full max-w-md mx-auto mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Health</span>
          <span className="text-sm font-medium text-gray-700">
            {MAX_WRONG - wrongGuesses}/{MAX_WRONG}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${getHealthColor()} rounded-full`}
            initial={{ width: "100%" }}
            animate={{ width: `${healthPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>
    )
  }

  const renderWord = () => {
    return secretWord
      ? secretWord.split("").map((letter, idx) => (
          <motion.span
            key={idx}
            className="inline-block mx-2 text-3xl font-bold border-b-4 border-gray-400 w-10 h-12 text-center leading-10"
            initial={{ rotateY: 0 }}
            animate={guessedLetters.includes(letter) ? { rotateY: [0, 180, 0] } : {}}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            {guessedLetters.includes(letter) ? letter.toUpperCase() : ""}
          </motion.span>
        ))
      : null
  }

  const renderKeyboard = () => {
    const letters = "abcdefghijklmnopqrstuvwxyz".split("")
    return (
      <div className="grid grid-cols-7 gap-2 mt-8 max-w-2xl mx-auto">
        {letters.map((l) => (
          <motion.button
            key={l}
            className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
              guessedLetters.includes(l)
                ? secretWord.includes(l)
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
                : "bg-blue-500 text-white hover:bg-blue-600 active:scale-95"
            }`}
            disabled={guessedLetters.includes(l)}
            onClick={() => handleGuess(l)}
            whileHover={{ scale: guessedLetters.includes(l) ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {l.toUpperCase()}
          </motion.button>
        ))}
      </div>
    )
  }

  const ShooterFigure = () => {
    return (
      <div className="flex items-center justify-center relative w-80 h-48 mx-auto mb-8">
        {/* Target (Player) */}
        <motion.div
          className="absolute right-8 bottom-8 w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-4xl shadow-lg"
          animate={
            gameOver && winner === "shooter"
              ? { scale: [1, 1.2, 0], rotate: [0, 180, 360], y: [0, -20, 100] }
              : bulletAnimation
              ? { scale: [1, 0.9, 1.1, 1], rotate: [0, -5, 5, 0] }
              : {}
          }
          transition={{ duration: gameOver ? 1.5 : 0.5 }}
        >
          🎯
          {gameOver && winner === "shooter" && (
            <motion.div
              className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-red-600 font-bold text-lg"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 1] }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              💥 BOOM!
            </motion.div>
          )}
        </motion.div>

        {/* Shooter */}
        <motion.div
          className="absolute left-8 bottom-8 w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center text-3xl shadow-lg"
          animate={bulletAnimation ? { x: [0, 5, 0] } : {}}
          transition={{ duration: 0.2 }}
        >
          🔫
        </motion.div>

        <AnimatePresence>
          {bulletAnimation && (
            <motion.div
              className="absolute left-28 bottom-16 w-3 h-3 bg-yellow-400 rounded-full shadow-lg"
              initial={{ x: 0, y: 0, scale: 1 }}
              animate={{
                x: [0, 50, 100, 150, 200],
                y: [0, -10, -15, -10, 0],
                scale: [1, 1.2, 1, 0.8, 0.5],
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                duration: 0.8,
                times: [0, 0.2, 0.5, 0.8, 1],
                ease: "easeOut",
              }}
            />
          )}
        </AnimatePresence>

        {/* Bullet holes (wrong guesses) */}
        <div className="absolute right-8 bottom-8 w-24 h-24 pointer-events-none">
          {[...Array(wrongGuesses)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-red-800 rounded-full"
              style={{
                left: `${20 + (i % 3) * 15}px`,
                top: `${20 + Math.floor(i / 3) * 15}px`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          🔫 Hangman Shooter
        </motion.h1>

        {/* Mode selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-2 shadow-lg">
            <button
              className={`px-6 py-3 m-1 rounded-lg font-semibold transition-all ${
                mode === "single" ? "bg-green-500 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setMode("single")}
            >
              Single Player
            </button>
            <button
              className={`px-6 py-3 m-1 rounded-lg font-semibold transition-all ${
                mode === "multi" ? "bg-green-500 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setMode("multi")}
            >
              Multiplayer
            </button>
          </div>
        </div>

        {mode === "multi" && !secretWord && (
          <motion.div
            className="bg-white rounded-xl p-6 shadow-lg mb-8 max-w-md mx-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 className="text-xl font-semibold text-center mb-4">Player {playerTurn}, enter a word for opponent:</h2>
            <input
              type="text"
              placeholder="Secret word"
              className="w-full border-2 border-gray-300 rounded-lg p-3 mb-3 focus:border-blue-500 focus:outline-none"
              value={inputWord}
              onChange={(e) => setInputWord(e.target.value)}
            />
            <input
              type="text"
              placeholder="Hint (optional)"
              className="w-full border-2 border-gray-300 rounded-lg p-3 mb-4 focus:border-blue-500 focus:outline-none"
              value={inputHint}
              onChange={(e) => setInputHint(e.target.value)}
            />
            <button
              className="w-full bg-blue-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              onClick={startMultiplayerRound}
            >
              Start Round
            </button>
          </motion.div>
        )}

        {secretWord && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <HealthBar />
            <ShooterFigure />

            <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
              <div className="text-center mb-6">
                <div className="flex justify-center items-center flex-wrap gap-1 mb-4">{renderWord()}</div>
                {hint && <p className="text-lg text-gray-600 italic">💡 Hint: {hint}</p>}
              </div>

              {renderKeyboard()}
            </div>

            {gameOver && (
              <motion.div
                className="bg-white rounded-xl p-8 shadow-lg text-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.h2
                  className={`text-4xl font-bold mb-4 ${winner === "guesser" ? "text-green-600" : "text-red-600"}`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                >
                  {winner === "guesser" ? "🎉 Guesser Wins!" : "💀 Shooter Wins!"}
                </motion.h2>

                {/* Reveal the correct word */}
                <p className="text-lg text-gray-700 mb-6">
                  The word was: <span className="font-bold text-blue-600">{secretWord.toUpperCase()}</span>
                </p>

                <div className="flex justify-center gap-4">
                  <button
                    className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors"
                    onClick={resetGame}
                  >
                    Play Again
                  </button>
                  {mode === "multi" && (
                    <button
                      className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                      onClick={switchTurn}
                    >
                      Switch Turn
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {mode === "multi" && (
          <div className="bg-white rounded-xl p-6 shadow-lg mt-8 max-w-md mx-auto">
            <h3 className="text-xl font-bold text-center mb-4">Scores</h3>
            <div className="flex justify-between text-lg">
              <span>
                Player 1: <strong>{scores.p1}</strong>
              </span>
              <span>
                Player 2: <strong>{scores.p2}</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
