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

/* import { Player } from './Player.js'

const deck = new Deck()
deck.shuffle()

const andreas = new Player('Andreas', 19)

while (andreas.canHit && !andreas.isBusted && !andreas.isNaturalWinner) {
  andreas.addToHand(deck.deal())
  console.log(andreas.toString())
}
 */

import { CardTable } from './CardTable.js'
import { Player } from './Player.js'

const cardTable = new CardTable(4)

const player1 = new Player('Player1', 19)
const dealer = new Player('Dealer', 16)

cardTable.playOut(dealer, player1)