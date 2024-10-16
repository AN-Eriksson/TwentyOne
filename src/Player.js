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
  #hand = []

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
   * @param {number} [standValue=14] - The value at which the player stands. Defaults to 14.
   */
  constructor (nickname, standValue = 14) {
    this.#nickname = nickname
    this.#standValue = standValue
  }

  /**
   * Checks if the player can hit.
   *
   * @returns {boolean} - True if the player can hit, otherwise False.
   */
  get canHit () {
    return true
  }

  /**
   * Checks if the player is busted (the value of the hand is greater than 21).
   *
   * @returns {boolean} - True if the player is busted, otherwise False.
   */
  get isBusted () {
    return true
  }
}
