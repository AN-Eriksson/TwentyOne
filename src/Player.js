/**
 * @file Module for the class Player.
 * @module src/Player
 * @author Andreas Eriksson <ae225ak@student.lnu.se>
 * @version 1.0.0
 */

import { PlayingCard } from './PlayingCard.js'

/**
 * Represents a player.
 *
 * @type {Player}
 */
export class Player {
  /**
   * The players hand.
   *
   * @type {PlayingCard[]}
   */
  #hand

  /**
   * The players nickname.
   *
   * @type {string}
   */
  #nickname

  /**
   * The players stand value.
   *
   * @type {number}
   */
  #standValue

  /**
   * Initializes a new instance of the Player class.
   *
   * @param {string} nickname - The players nickname.
   * @param {number} [standValue = 14] - The value at which the player stands. Defaults to 14.
   * @throws {TypeError} - If the nickname is not a string.
   * @throws {TypeError} - If the standValue is not an integer.
   * @throws {RangeError} - If the standValue is not between 8 and 18 inclusive.
   */
  constructor (nickname, standValue = 14) {
    if (typeof nickname !== 'string') {
      throw new TypeError('The nickname must be a string.')
    }

    // If an argument is provided run validation.
    // Check if the number of players is an integer, between 1 and 7 inclusive, or exactly 52.

    if (standValue !== undefined) {
      if (!Number.isInteger(standValue)) {
        throw new TypeError('standValue must be an integer!')
      } else if (standValue < 8 || standValue > 18) {
        throw new RangeError('standValue must be between 8 and 18!')
      }
    }

    this.#nickname = nickname
    this.#standValue = standValue
    this.#hand = []
  }

  /**
   * Checks if the player can hit.
   *
   * The player can hit if the value of the hand is less than the stand value.
   *
   * @returns {boolean} - True if the player can hit, otherwise False.
   */
  get canHit () {
    // If the player has less than two cards, the player must hit.
    if (this.#hand.length < 2) {
      return true
    }
    return this.valueOf() < this.#standValue
  }

  /**
   * Checks if the player is busted (the value of the hand is greater than 21).
   *
   * @returns {boolean} - True if the player is busted, otherwise False.
   */
  get isBusted () {
    return this.valueOf() > 21
  }

  /**
   * Checks if the player is a natural winner. For a natural win the player must have a hand value of 21 or have a hand with 5 cards without being busted.
   *
   * @returns {boolean} - True if the player is a natural winner, otherwise False.
   */
  get isNaturalWinner () {
    return (this.valueOf() === 21) || (this.#hand.length === 5 && !this.isBusted)
  }

  /**
   * Returns the players nickname.
   *
   * @returns {string} - The players nickname.
   */
  get nickname () {
    return this.#nickname
  }

  /**
   * Add a card to the players hand.
   *
   * @param {PlayingCard} card - The card to add to the players hand.
   */
  addToHand (card) {
    this.#hand.push(card)
  }

  /**
   * Discards the players hand.
   *
   * @returns {PlayingCard[]} - The discarded hand.
   */
  discardHand () {
    return this.#hand.splice(0, this.#hand.length)
  }

  /**
   * Returns a string representing the the players nickname, the players hand and its value.
   *
   * @returns {string} - A string representation of the object.
   */
  toString () {
    let returnString = `${this.#nickname}: `

    // If the player has a hand, display the hand and its value, otherwise display a dash.
    if (this.valueOf() !== 0) {
      returnString += `Hand: ${this.#hand.join(' ')} - Value: ${this.valueOf()}`
    } else {
      returnString += '-'
    }

    return returnString
  }

  /**
   * Returns the value of the players hand.
   *
   * @returns {number} - The value of the players hand.
   */
  valueOf () {
    const handValueDefaultAce = this.#hand.reduce((accumulator, currentValue) => accumulator + currentValue, 0)

    // Check if the hand contains an ace.
    const hasAce = this.#hand.some(card => card.rank === 1)

    if (hasAce) {
      // Try counting one of the aces as 14.
      const handValueBigAce = handValueDefaultAce + 13
      // If the hand value with Ace counted as 14 does not bust the player and is higher than the stand value, return that value.
      if (handValueBigAce <= 21 && handValueBigAce > this.#standValue) {
        return handValueBigAce
      }
    }

    return handValueDefaultAce
  }
}
