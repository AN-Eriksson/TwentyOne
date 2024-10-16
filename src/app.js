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

const deck = new Deck()
console.log(deck.toString(), '\n')

deck.shuffle()
console.log(deck.toString(), '\n')

const drawnCard1 = deck.deal()
const drawnCard2 = deck.deal()
const drawnCard3 = deck.deal()


console.log(drawnCard1)
console.log(drawnCard2)
console.log(drawnCard3)

console.log(deck.toString(), '\n')
