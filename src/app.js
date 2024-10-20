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

// Convert argument from string to number
const argNumberOfRounds = Number(args[0])
let numberOfRounds = 1

// Check if the number of rounds is provided or if the number of rounds is 0
if (argNumberOfRounds || argNumberOfRounds === 0) {
  // Check if the number of rounds is an integer
  if (!Number.isInteger(argNumberOfRounds)) {
    throw new TypeError('Number of rounds must be an integer')

    // Check if the number of rounds is between 1 and 5 inclusive
  } else if (argNumberOfRounds < 1 || argNumberOfRounds > 5) {
    throw new RangeError('Number of rounds must be between 1 and 5')
  }
  numberOfRounds = argNumberOfRounds
}

// Convert argument from string to number
const argNumberOfPlayers = Number(args[1])
let numberOfPlayers = 3

// Check if the number of players is provided or if the number of players is 0
if (argNumberOfPlayers || argNumberOfPlayers === 0) {
  // Check if the number of players is an integer
  if (!Number.isInteger(argNumberOfPlayers)) {
    throw new TypeError('Number of players must be an integer')

    // Check if the number of players is between 1 and 7 inclusive
  } else if ((argNumberOfPlayers < 1 || argNumberOfPlayers > 7) && argNumberOfPlayers !== 52) {
    throw new RangeError('Number of players must be between 1 and 7, or exactly 52')
  }
  numberOfPlayers = argNumberOfPlayers
}

// const cardTable = new CardTable(numberOfPlayers)
// cardTable.playRounds(numberOfRounds)

try {
  const cardTable = new CardTable(numberOfPlayers)
  cardTable.playRounds(numberOfRounds)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1

  if (error.message === 'The deck is empty!') {
    process.exitCode = 28
    console.log('exitcode 28')
  }
}
