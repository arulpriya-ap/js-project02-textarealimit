# js-project02-textarealimit
This project is build using HTMl, CSS and JavaScript for adding text limitation functionality in text area input field
# Tell Us About Yourself - Character Limited Textarea

## Project Overview

This project is a simple web-based application built using **HTML, CSS, and JavaScript** that allows users to enter a short description about themselves using a textarea input. The main objective of this project is to implement a **real-time character counter with a limit of 200 characters**, along with dynamic validation and user feedback.

The application helps users track how many characters they have typed and how many remain, improving input control and user experience.

## Features

### Character Counter
- Displays the number of characters typed in real-time.
- Updates dynamically as the user types.
- Format: `current characters / 200`.

### Remaining Characters Display
- Shows how many characters are still available.
- Updates instantly with every input.

### Character Limit Validation
- Maximum allowed limit is **200 characters**.
- Once the limit is reached:
  - Textarea gets disabled.
  - A warning message is displayed.
  - A thank-you message is shown to the user.
  - Input border changes to red.

### Dynamic Styling
- Green border indicates active, valid input.
- Red border indicates character limit exceeded.

### Clear Button Functionality
- Provides a button to reset the form.
- Reloads the page to clear all input and reset the counter.

## Technologies Used

- HTML5
- CSS3
- JavaScript (DOM Manipulation)
- Event Handling (`input`, `click`)
- Conditional Statements
- Location API (`location.reload()`)

## JavaScript Concepts Implemented

### DOM Manipulation
Used `getElementById()` to access and update UI elements dynamically.

### Event Handling
- `input` event used for real-time character tracking.
- `click` event used for clearing/resetting the textarea.

### Conditional Logic
- Applied conditions to check when the character limit reaches 200.
- Disabled input and displayed messages accordingly.

### Dynamic UI Updates
- Updated text content for character count, remaining count, warnings, and thank-you note.
- Changed textarea border color based on input state.

## Learning Outcomes

Through this project, I learned:

- How to track user input in real-time.
- How to implement character limits in textarea fields.
- How to dynamically update UI elements using JavaScript.
- How to use event listeners effectively.
- How to enhance user experience with instant feedback.
