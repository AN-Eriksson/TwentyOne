/**
 * @file Module for the class Deck.
 * @module src/Deck
 * @author Johan Leitet <johan.leitet@lnu.se>
 * @author Mats Loock <mats.loock@lnu.se>
 * @author Andreas Eriksson <ae225ak@student.lnu.se>
 * @version 2.0.0
 */

import { PlayingCard } from './PlayingCard.js'

/**
 * Represents a deck.
 */
export class Deck {
  /**
   * Array of playing cards.
   *
   * @type {PlayingCard[]}
   */
  #playingCards

  /**
   * Initializes a new instance of the Deck class.
   */
  constructor () {
    this.#playingCards = []

    for (const suit of PlayingCard.suits) {
      for (const rank of PlayingCard.ranks) {
        this.#playingCards.push(new PlayingCard(rank, suit))
      }
    }
  }

  /**
   * Gets the number of playing cards in the deck.
   *
   * @returns {number} The number of playing cards in the deck.
   */
  get count () {
    return this.#playingCards.length
  }

  /**
   * Adds playing cards to the deck.
   *
   * @param {PlayingCard[]} cards - The playing cards to add to the deck.
   */
  add (cards) {
    for (const card of cards) {
      this.#playingCards.push(card)
    }
  }

  /**
   * Deals the top/last card from the deck.
   *
   * @returns {PlayingCard} - The top/last card from the deck.
   */
  deal () {
    return this.#playingCards.pop()
  }

  /**
   * Shuffles the array of playing cards in place.
   */
  shuffle () {
    for (let i = this.#playingCards.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1))
      ;[this.#playingCards[i], this.#playingCards[randomIndex]] = [this.#playingCards[randomIndex], this.#playingCards[i]]
    }
  }

  /**
   * Returns a string representing the object.
   *
   * @returns {string} A string that represents the current object.
   */
  toString () {
    return this.#playingCards.join(' ')
  }
}
