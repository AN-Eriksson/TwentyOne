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
  /**
   * The dealer.
   *
   * @type {Player}
   */
  #dealer

  /**
   * The deck of cards.
   *
   * @type {Deck}
   */
  #deck

  /**
   * The discard pile.
   *
   * @type {PlayingCard[]}
   */
  #discardPile

  /**
   * The players at the table.
   *
   * @type {Player[]}
   */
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

  // compareHands (dealer, Player)

  /**
   * Deals a card.
   *
   * @returns {PlayingCard} - The card that was dealt.
   */
  deal () {
    return this.#deck.deal()
  }
  // playOut (dealer, Player)
  // playRounds (numberOfRounds)
}
