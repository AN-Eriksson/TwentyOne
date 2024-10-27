/**
 * @file The starting point of the application.
 * @module src/app
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author Andreas Eriksson <ae225ak@student.lnu.se>
 * @version 2.0.0
 */

import { CardTable } from './CardTable.js'

// Argument validation functions

/**
 * Validate the number of players provided as an argument.
 *
 * @param {*} argNumberOfPlayers - The argument provided
 * @returns {number|undefined} - The number of players or undefined if no argument was provided.
 * @throws {TypeError} - If the number of players is not an integer.
 * @throws {RangeError} - If the number of players is not between 1 and 7 inclusive, or exactly 52.
 */
function validateNumberOfPlayers (argNumberOfPlayers) {
  // If an argument is provided run validation.
  if (argNumberOfPlayers !== undefined) {
    // Check if the number of players is an integer.
    if (!Number.isInteger(argNumberOfPlayers)) {
      throw new TypeError('Number of players must be an integer!')

      // Check if the number of players is between 1 and 7 inclusive.
    } else if ((argNumberOfPlayers < 1 || argNumberOfPlayers > 7) && argNumberOfPlayers !== 52) {
      throw new RangeError('Number of players must be between 1 and 7, or exactly 52!')
    }
  }
  return argNumberOfPlayers
}

/**
 * Validate the number of rounds provided as an argument.
 *
 * @param {*} argNumberOfRounds - The argument provided
 * @returns {number|undefined} - The number of rounds or undefined if no argument was provided.
 * @throws {TypeError} - If the number of rounds is not an integer.
 * @throws {RangeError} - If the number of rounds is not between 1 and 5 inclusive.
 */
function validateNumberOfRounds (argNumberOfRounds) {
  // If an argument is provided run validation.
  if (argNumberOfRounds !== undefined) {
    // Check if the number of rounds is an integer.
    if (!Number.isInteger(argNumberOfRounds)) {
      throw new TypeError('Number of rounds must be an integer!')

      // Check if the number of rounds is between 1 and 5 inclusive.
    } else if (argNumberOfRounds < 1 || argNumberOfRounds > 5) {
      throw new RangeError('Number of rounds must be between 1 and 5!')
    }
  }
  return argNumberOfRounds
}

// Handle command line arguments.
const args = process.argv.slice(2)

// If arguments are provided, convert them to numbers otherwise keep them as undefined.
let argNumberOfRounds = args[0]
let argNumberOfPlayers = args[1]
if (argNumberOfRounds !== undefined) {
  argNumberOfRounds = Number(argNumberOfRounds)
}

if (argNumberOfPlayers !== undefined) {
  argNumberOfPlayers = Number(argNumberOfPlayers)
}

try {
  // Validate the number of rounds and players.
  const numberOfRounds = validateNumberOfRounds(argNumberOfRounds)
  const numberOfPlayers = validateNumberOfPlayers(argNumberOfPlayers)

  // Set default process exit code.
  process.exitCode = 0

  // Create a new CardTable and start the game.
  const cardTable = new CardTable(numberOfPlayers)
  cardTable.playRounds(numberOfRounds)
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
}

// Print the exit code.
console.log(`Process exit code: ${process.exitCode}`)
