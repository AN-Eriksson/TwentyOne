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
   * @param {number} [numberOfPlayers = 3] - The number of players at the table. Default is 3.
   * @throws {TypeError} - If the number of players is not an integer.
   * @throws {RangeError} - If the number of players is not between 1 and 7 inclusive, or exactly 52.
   */
  constructor (numberOfPlayers = 3) {
    // If an argument is provided run validation.
    // Check if the number of players is an integer, between 1 and 7 inclusive, or exactly 52.

    if (numberOfPlayers !== undefined) {
      if (!Number.isInteger(numberOfPlayers)) {
        throw new TypeError('Number of players must be an integer!')
      } else if ((numberOfPlayers < 1 || numberOfPlayers > 7) && numberOfPlayers !== 52) {
        throw new RangeError('Number of players must be between 1 and 7, or exactly 52!')
      }
    }

    // Dealer standValue ranges from 14 to 17 inclusive.
    this.#dealer = new Player('Dealer', Math.floor(Math.random() * (17 - 14 + 1) + 14))
    this.#deck = new Deck()
    this.#discardPile = []
    this.#players = []

    // Add players to the table with random stand values ranging from 8 to 18 inclusive.
    for (let i = 0; i < numberOfPlayers; i++) {
      this.#players.push(new Player(`Player${i + 1}`, Math.floor(Math.random() * (18 - 8 + 1) + 8)))
    }
  }

  /**
   * Compares the hands of the dealer and the player.
   *
   * @param {Player} dealer - The dealer.
   * @param {Player} player - The Player.
   * @returns {Player} - The winner.
   */
  compareHands (dealer, player) {
    const dealerValue = dealer.valueOf()
    const playerValue = player.valueOf()
    let winner

    // Player wins if they have a higher hand value than the dealer. Dealer wins a draw.
    if (playerValue > dealerValue) {
      winner = player
    } else {
      winner = dealer
    }
    return winner
  }

  /**
   * Deals a card.
   *
   * @throws {Error} - If the deck is empty
   * @returns {PlayingCard} - The card that was dealt.
   */
  deal () {
    // Refill the deck from the discard pile if it only has one card left, and shuffle the deck before dealing.
    if (this.#deck.count === 1) {
      const cardsToAdd = this.#discardPile.splice(0, this.#discardPile.length)
      this.#deck.add(cardsToAdd)
      this.#deck.shuffle()
    }

    const dealtCard = this.#deck.deal()

    // If the deck is empty deal() returns undefined so an error is thrown.
    if (!dealtCard) {
      throw new Error('The deck is empty!')
    }

    return dealtCard
  }

  /**
   * One round player vs dealer.
   *
   * @param {Player} dealer - The dealer.
   * @param {Player} player - The Player.
   * @throws {Error} - If the deck is empty
   */
  playOut (dealer, player) {
    // Flag to determine if the dealer should hit. Default is true.
    let dealerShouldHit = true

    // Player hits until they can't hit anymore, and then it is the dealers turn if the player hasn't busted or won naturally.

    while (player.canHit) {
      player.addToHand(this.deal())

      if (player.isBusted || player.isNaturalWinner) {
        dealerShouldHit = false // No need to hit if player is busted or has a natural win.
        break
      }
    }

    if (dealerShouldHit) {
      while (dealer.canHit) {
        dealer.addToHand(this.deal())

        if (dealer.isBusted || dealer.isNaturalWinner) {
          break
        }
      }
    }
  }

  /**
   * Plays a number of rounds and prints the result.
   *
   * @param {number} [numberOfRounds = 1] - The number of rounds to play. Default is 1.
   * @throws {TypeError} - If the number of rounds is not an integer.
   * @throws {RangeError} - If the number of rounds is not between 1 and 5 inclusive.
   * @throws {Error} - If the deck is empty
   */
  playRounds (numberOfRounds = 1) {
    // If an argument is provided run validation.
    // Check if the number of rounds is an integer and between 1 and 5 inclusive.

    if (numberOfRounds !== undefined) {
      if (!Number.isInteger(numberOfRounds)) {
        throw new TypeError('Number of rounds must be an integer!')
      } else if (numberOfRounds < 1 || numberOfRounds > 5) {
        throw new RangeError('Number of rounds must be between 1 and 5!')
      }
    }

    for (let i = 0; i < numberOfRounds; i++) {
      console.log(`Round #${i + 1}`)
      console.log('-----------------------')

      // Every player gets a first card
      this.#players.forEach(player => {
        player.addToHand(this.deal())
      })

      // Each player in turn plays against the dealer.
      this.#players.forEach(player => {
        this.playOut(this.#dealer, player)

        // Decide who wins.
        let winner

        if (player.isNaturalWinner || this.#dealer.isBusted) {
          winner = player
        } else if (this.#dealer.isNaturalWinner || player.isBusted) {
          winner = this.#dealer
        }

        // If no one has won naturally or busted, compare the hands.

        if (!winner) {
          winner = this.compareHands(this.#dealer, player)
        }

        // Format and print the result.

        let playerReturnString = player.toString()
        let dealerReturnString = this.#dealer.toString()

        if (player.isBusted) {
          playerReturnString += ' - BUSTED!'
        }

        if (this.#dealer.isBusted) {
          dealerReturnString += ' - BUSTED!'
        }

        console.log(playerReturnString)
        console.log(dealerReturnString)
        console.log(`Winner: ${winner.nickname}`)

        // Discard the hands.
        this.#discardPile.push(...player.discardHand())
        this.#discardPile.push(...this.#dealer.discardHand())

        console.log('-----------------------')
      })
    }
  }
}
