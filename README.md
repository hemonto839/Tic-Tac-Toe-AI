# Tic Tac Toe Game with Minimax AI

This is a simple Tic Tac Toe game built using HTML, CSS, and JavaScript. The game allows a human player to play against an AI bot.

## About the Game

The player competes against an AI opponent in a classic 3x3 Tic Tac Toe board. The AI is powered by the **Minimax algorithm**, which helps the bot make smart decisions by checking all possible future moves before choosing the best one.

## How the AI Works

The Minimax algorithm works by simulating possible moves for both the AI and the human player. It gives scores to the final results:

- AI win: positive score
- Human win: negative score
- Draw: zero score

The AI tries to choose the move with the highest score, while assuming that the human player will also make the best possible move. This makes the bot difficult to beat.

## Features

- Human vs AI gameplay
- Smart AI using Minimax algorithm
- Random starting player
- Winning line animation
- Restart game option
- Simple and clean user interface
- Turn-based game status display

## Technologies Used

- HTML
- CSS
- JavaScript

## What I Learned

Through this project, I learned how to manage game state using JavaScript arrays, check winning conditions, handle user interactions, and apply the Minimax algorithm to build an intelligent game bot. I also learned how recursion and backtracking work in a real project.

## Future Improvements

- Add difficulty levels
- Add score tracking
- Improve mobile responsiveness
- Add sound effects
- Add player name input