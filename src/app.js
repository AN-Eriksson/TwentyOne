/**
 * @file The starting point of the application.
 * @module src/app
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author Andreas Eriksson <ae225ak@student.lnu.se>
 * @version 2.0.0
 */

// TODO: Replace the code below with your own game logic.

import { Deck } from './Deck.js'

import { CardTable } from './CardTable.js'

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

// Handle command line arguments
const args = process.argv.slice(2)

// [rundor, spelare] = args
// rundor 1-5
// spelare 1-7, samt 52

// Convert argument from string to number
const numberOfRounds = Number(args[0])

// Check if the number of rounds is provided or if the number of rounds is 0
if (numberOfRounds || numberOfRounds === 0) {
  // Check if the number of rounds is an integer
  if (!Number.isInteger(numberOfRounds)) {
    throw new TypeError('Number of rounds must be an integer')

    // Check if the number of rounds is between 1 and 5 inclusive
  } else if (numberOfRounds < 1 || numberOfRounds > 5) {
    throw new RangeError('Number of rounds must be between 1 and 5')
  }
}

// Convert argument from string to number
const numberOfPlayers = Number(args[1])

const cardTable = new CardTable(numberOfPlayers)

cardTable.playRounds(numberOfRounds)
