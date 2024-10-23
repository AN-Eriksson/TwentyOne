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
   */
  constructor (numberOfPlayers = 3) {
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
   * @returns {PlayingCard} - The card that was dealt.
   */
  deal () {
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
   */
  playOut (dealer, player) {
    /**
     * Refills the deck from the discard pile if it only has one card left, and shuffles the deck.
     */
    const handleDeckRefill = () => {
      if (this.#deck.toString().split(' ').length === 1) {
        const cardsToAdd = this.#discardPile.splice(0, this.#discardPile.length)
        this.#deck.add(cardsToAdd)
        this.#deck.shuffle()
      }
    }

    // Flag to determine if the dealer should hit. Default is true.
    let dealerShouldHit = true

    // Player hits until they can't hit anymore, and then it is the dealers turn if the player hasn't busted or won naturally.

    while (player.canHit) {
      handleDeckRefill()
      player.addToHand(this.deal())

      if (player.isBusted || player.isNaturalWinner) {
        dealerShouldHit = false // No need to hit if player is busted or has a natural win.
        break
      }
    }

    if (dealerShouldHit) {
      while (dealer.canHit) {
        handleDeckRefill()
        dealer.addToHand(this.deal())

        if (dealer.isBusted || dealer.isNaturalWinner) {
          break
        }
      }
    }
  }

  /**
   * Plays a number of rounds.
   *
   * @param {number} [numberOfRounds = 1] - The number of rounds to play. Default is 1.
   */
  playRounds (numberOfRounds = 1) {
    for (let i = 0; i < numberOfRounds; i++) {
      // Before starting the new round empty the discard pile if not empty, add it to the deck and shuffle.
      if (this.#discardPile.length > 0) {
        const cardsToAdd = this.#discardPile.splice(0, this.#discardPile.length)
        this.#deck.add(cardsToAdd)
        this.#deck.shuffle()
      } else {
        // If the discard pile is empty, just shuffle the deck (first round)
        this.#deck.shuffle()
      }

      console.log(`Round #${i + 1}`)
      console.log('-----------------------')

      // Every player gets a first card
      this.#players.forEach(player => {
        player.addToHand(this.deal())
      })

      // Each player in turn plays against the dealer
      this.#players.forEach(player => {
        this.playOut(this.#dealer, player)

        // Decide who wins
        let winner

        if (player.isNaturalWinner) {
          winner = player
        } else if (player.isBusted) {
          winner = this.#dealer
        } else if (this.#dealer.isBusted) {
          winner = player
        } else if (this.#dealer.isNaturalWinner) {
          winner = this.#dealer
        }

        // If no one has won naturally or busted, compare the hands

        if (!winner) {
          winner = this.compareHands(this.#dealer, player)
        }

        // Format and print the result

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

        // Discard the hands
        this.#discardPile.push(...player.discardHand())
        this.#discardPile.push(...this.#dealer.discardHand())

        console.log('-----------------------')
      })
    }
  }
}
