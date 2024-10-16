/**
 * @file Module for the class CardTable.
 * @module src/CardTable
 * @author Andreas Eriksson <ae225ak@student.lnu.se>
 * @version 1.0.0
 */

import { Deck } from './Deck.js'
import { PlayingCard } from './PlayingCard.js'
import { Player } from './Player.js'

/**
 * Represents a card table.
 *
 * @type {CardTable}
 */
export class CardTable {
  #dealer
  #deck
  #discardPile
  #players

  /**
   * Initializes a new instance of the CardTable class.
   *
   * @param {number} numberOfPlayers - The number of players at the table.
   */
  constructor (numberOfPlayers) {
    this.#dealer = new Player('Dealer', 16)
    this.#deck = new Deck()
    this.#discardPile = []
    this.#players = []
  }
}
