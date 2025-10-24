import { defineStore } from 'pinia'
import { ref } from 'vue'

export const store = defineStore('user', {
  state: () => ({
    wishlist: [],
    cart: [],
    total: 0,
    games: [
      {
        id: 'cyber-rush',
        name: 'Cyber Rush',
        genre: 'Action',
        rating: 9.2,
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/futuristic-cyberpunk-racing-game-with-neon-lights-qPVB2KbkzVVEGY5nsy4jBDOa8ukbrB.jpg',

        image: '/futuristic-cyberpunk-racing-game-with-neon-lights.jpg',
        description:
          'Experience high-speed racing through neon-lit cyberpunk cities. Master advanced driving techniques and compete against elite racers.',
        storyline:
          'In the year 2157, mega-cities are controlled by mega-corporations. You are a street racer trying to make a name for yourself in the underground racing circuit. Compete in illegal street races, customize your vehicle, and become a legend.',
        developer: 'Neon Studios',
        releaseDate: 'March 2024',
        platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
      },
      {
        id: 'star-raiders',
        name: 'Star Raiders',
        genre: 'Sci-Fi Shooter',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/futuristic-sci-fi-strategy-game-with-holographic-interface-CFWWB351jzVGsHG8maJeOZp7NVTDA8.jpg',

        rating: 8.8,
        image: '/space-combat-game-with-alien-ships-and-stars.jpg',
        description:
          'Defend the galaxy from alien invasions. Pilot advanced spacecraft and engage in epic space battles across multiple star systems.',
        storyline:
          'Humanity has expanded across the galaxy, but a mysterious alien force threatens to destroy everything. As the last hope of the Galactic Federation, you must pilot the most advanced starfighter ever built and stop the invasion.',
        developer: 'Cosmic Games',
        releaseDate: 'February 2024',
        platforms: ['PC', 'PlayStation 5', 'Nintendo Switch'],
      },
      {
        id: 'mystic-realms',
        name: 'Mystic Realms',
        genre: 'Fantasy RPG',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/fantasy-rpg-with-magical-creatures-and-enchanted-f-hCrcEsYWpKX7BVOVNjiNQsXm2L0nvw.jpg',
        rating: 9.5,
        image: '/fantasy-rpg-with-magical-creatures-and-ench-f.jpg',
        description:
          'Embark on an epic fantasy adventure filled with magic, mystery, and mythical creatures. Explore vast realms and uncover ancient secrets.',
        storyline:
          'The ancient magic that protected the realms has been shattered. Dark forces are rising, and only a chosen hero can restore balance. Journey through enchanted forests, treacherous mountains, and forgotten dungeons to save the world.',
        developer: 'Fantasy Forge',
        releaseDate: 'January 2024',
        platforms: ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch'],
      },
      {
        id: 'rogue-strike',
        name: 'Rogue Strike',
        genre: 'Tactical Stealth',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/tactical-stealth-game-with-spy-agent-in-shadows-mdwJywsAyQV8PeAPbFGWVylwKwhfMG.jpg',

        rating: 8.9,
        image: '/tactical-stealth-game-with-spy-agent-in-shadows.jpg',
        description:
          'Master the art of stealth and espionage. Complete covert missions, eliminate targets silently, and uncover global conspiracies.',
        storyline:
          'You are a highly trained operative for an elite intelligence agency. Your mission: infiltrate enemy bases, gather intelligence, and eliminate threats to national security. Every decision matters, and one mistake could be your last.',
        developer: 'Shadow Games',
        releaseDate: 'April 2024',
        platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
      },
      {
        id: 'void-explorer',
        name: 'Void Explorer',
        genre: 'Adventure',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/space-exploration-game-with-planets-and-nebulas-6RXipuBn6GxMnx4xFZK3fjUUBWkjzG.jpg',

        rating: 8.6,
        image: '/space-exploration-game-with-planets-and-nebulas.jpg',
        description:
          'Explore uncharted planets and discover alien civilizations. Unravel the mysteries of the universe in this epic space adventure.',
        storyline:
          'Humanity has finally achieved interstellar travel. As the captain of the exploration vessel Void Explorer, you venture into unknown space to discover new worlds and make first contact with alien species.',
        developer: 'Stellar Games',
        releaseDate: 'May 2024',
        platforms: ['PC', 'PlayStation 5'],
      },
      {
        id: 'shadow-legends',
        name: 'Shadow Legends',
        genre: 'Dark Fantasy',
        rating: 9.1,
        image: '/dark-fantasy-game-with-gothic-castle-and-shadows.jpg',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/dark-fantasy-game-with-gothic-castle-and-shadows-x2gU9IjGF8HaH573wLpJKnLVHaMxvz.jpg',

        description:
          'Rise from the shadows and claim your destiny. Battle dark forces, master forbidden magic, and become the ultimate legend.',
        storyline:
          'In a world consumed by darkness, a lone warrior emerges with the power to change everything. Uncover the truth behind the eternal night and restore light to the realm.',
        developer: 'Dark Studios',
        releaseDate: 'June 2024',
        platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
      },
      {
        id: 'quantum-nexus',
        name: 'Quantum Nexus',
        genre: 'Sci-Fi Strategy',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/space-combat-game-with-alien-ships-and-stars-xaINSWwiyjGKJQ72rlARTukmuBxK3U.jpg',

        rating: 8.7,
        image: '/futuristic-sci-fi-strategy-game-with-holographic-interface.jpg',
        description:
          'Command your fleet across the galaxy. Build alliances, wage wars, and shape the future of civilization.',
        storyline:
          'The galaxy is at a crossroads. As a commander of a powerful faction, you must navigate political intrigue, resource management, and epic battles to secure your place in the cosmos.',
        developer: 'Nexus Games',
        releaseDate: 'July 2024',
        platforms: ['PC', 'PlayStation 5', 'Nintendo Switch'],
      },
      {
        id: 'echo-chamber',
        name: 'Echo Chamber',
        genre: 'Puzzle Adventure',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/puzzle-adventure-game-with-mysterious-chambers-Qu9raCVfolzWliGVOF63g4Ef2yzCpN.jpg',

        rating: 8.4,
        image: '/puzzle-adventure-game-with-mysterious-chambers.jpg',
        description:
          'Solve mind-bending puzzles in a mysterious world. Uncover secrets and escape the echo chamber.',
        storyline:
          'You awaken in a strange facility with no memory. Navigate through interconnected chambers, solve complex puzzles, and discover the truth about your past.',
        developer: 'Puzzle Labs',
        releaseDate: 'August 2024',
        platforms: ['PC', 'PlayStation 5', 'Nintendo Switch'],
      },
      {
        id: 'inferno-clash',
        name: 'Inferno Clash',
        genre: 'Action Fighting',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/action-fighting-game-with-fiery-combat-ZKpOFn6h2oEpp0vlJAL0gtlcKQCM4O.jpg',

        rating: 9.0,
        image: '/action-fighting-game-with-fiery-combat.jpg',
        description:
          'Engage in intense one-on-one battles. Master devastating combos and become the ultimate fighter.',
        storyline:
          "Enter the Inferno Tournament where the world's greatest fighters gather. Prove your worth, unlock hidden techniques, and become a legend.",
        developer: 'Combat Studios',
        releaseDate: 'September 2024',
        platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
      },
      {
        id: 'neon-nights',
        name: 'Neon Nights',
        genre: 'Cyberpunk Adventure',
        rating: 8.8,
        image: '/cyberpunk-neon-city-adventure-game.jpg',
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/cyberpunk-neon-city-adventure-game-ntbIs5M4GdNnK34cp52FWehY5NfjCD.jpg',

        description:
          'Navigate the neon-lit streets of a futuristic metropolis. Make choices that shape your destiny.',
        storyline:
          'In a city where corporations rule and technology reigns, you must navigate the dangerous underworld to survive and thrive.',
        developer: 'Neon Dreams',
        releaseDate: 'October 2024',
        platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
      },
    ],
  }),
  actions: {
    addtowishlist(game) {
      const exists = this.wishlist.some((item) => item.id === game.id)
      console.log(game)
      if (!exists) {
        this.wishlist.push(game)
      }
    },
    removegame(game) {
      this.wishlist.pop(game)
    },
    removecartgame(game) {
      this.cart.pop(game)
    },
    addtocart(game) {
      this.cart.push(game)
    },
  },
})
