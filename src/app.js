/**
 * @file The starting point of the application.
 * @module src/app
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author Andreas Eriksson <ae225ak@student.lnu.se>
 * @version 2.0.0
 */

import { CardTable } from './CardTable.js'

// Handle command line arguments.
// If arguments are provided, convert them to numbers otherwise keep them as undefined.
const args = process.argv.slice(2)

let argNumberOfRounds = args[0]
let argNumberOfPlayers = args[1]
if (argNumberOfRounds !== undefined) {
  argNumberOfRounds = Number(argNumberOfRounds)
}

if (argNumberOfPlayers !== undefined) {
  argNumberOfPlayers = Number(argNumberOfPlayers)
}

try {
  // Set default process exit code.
  process.exitCode = 0

  // Create a new CardTable and start the game.
  const cardTable = new CardTable(argNumberOfPlayers)
  cardTable.playRounds(argNumberOfRounds)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1

  // Set exit codes for specific errors based on the error message thrown.
  if (error.message === 'The deck is empty!') {
    process.exitCode = 28
  } else if (error.message === 'Number of rounds must be an integer!' || error.message === 'Number of rounds must be between 1 and 5!') {
    process.exitCode = 26
  } else if (error.message === 'Number of players must be an integer!' || error.message === 'Number of players must be between 1 and 7, or exactly 52!') {
    process.exitCode = 27
  }
} finally {
  // Print the exit code.
  console.log(`Process exit code: ${process.exitCode}`)
}
