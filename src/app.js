/**
 * @file The starting point of the application.
 * @module src/app
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author // TODO: YOUR NAME <YOUR EMAIL>
 * @version 2.0.0
 */

// TODO: Replace the code below with your own game logic.

import { Deck } from './Deck.js'

/* try {
  // Create a deck, view its 52 playing cards,...
  const deck = new Deck()
  console.log(deck.toString(), '\n')

  // ...shuffle the deck and show the playing cards again.
  deck.shuffle()
  console.log(deck.toString(), '\n')
} catch (e) {
  console.error(e.message)
} */

// TEST AREA

import { Player } from './Player.js'

const deck = new Deck()
deck.shuffle()

const andreas = new Player('Andreas', 17)

const randomCard1 = deck.deal()
const randomCard2 = deck.deal()

andreas.addToHand(randomCard1)
andreas.addToHand(randomCard2)

console.log(andreas.toString())
andreas.discardHand()
console.log(andreas.toString())