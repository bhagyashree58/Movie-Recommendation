# Implementation of Movie Recommendation System

## Project Overview

This project is a simple frontend-based Movie Recommendation System created using `HTML`, `CSS`, and `JavaScript`.
The system allows the user to:

1. Select a movie language such as `Hindi`, `Tamil`, `Telugu`, or `English`
2. Select a movie genre such as `Romantic`, `Action`, `Suspense`, `Horror`, `Comedy`, or `Sci-Fi`
3. Select a movie period such as:
   - `New`
   - `Old`
   - `2020-2026`
   - `2010-2020`
4. Select a movie rating such as:
   - `8+`
   - `7-7.9`
   - `6-6.9`
   - `Below 6`
5. View recommended movies that match all selections

## Technologies Used

- `HTML` for page structure
- `CSS` for styling, layout, and responsive design
- `JavaScript` for the movie data, filtering logic, and dynamic UI updates

## File Structure

- `index.html`
  Creates the page layout with sections for language selection, genre selection, period selection, and movie results.

- `style.css`
  Designs the interface using custom colors, cards, buttons, and responsive layout rules.

- `script.js`
  Stores the language-based movie database, handles button clicks, filters movie recommendations, and updates the result area.

## Implementation Details

### 1. User Interface

The user interface is divided into three main parts:

- Header section
  Shows the project title and instructions for the user.

- Selection section
  Contains buttons for movie languages, genres, period filters, and rating filters.

- Results section
  Displays the recommended movies based on the selected genre and selected period.

### 2. Language Selection

In `script.js`, the movie data is grouped first by language and then by genre inside the `movieDatabase` object.

When the user clicks a language button:

- The selected language is stored in the `state` object
- The selected genre is reset
- The selected period is reset
- The selected rating is reset
- The genre buttons, filter buttons, and result section are refreshed

### 3. Genre Selection

After a language is chosen, the app shows the matching genres for that language.
Each genre contains a list of movie objects with:

- `title`
- `year`
- `rating`
- `description`

When the user clicks a genre button:

- The selected genre is stored in the `state` object
- The selected period is reset
- The selected rating is reset
- The filter buttons and result section are refreshed

### 4. Period Selection

The second step uses the `filters` array in `script.js`.
Each filter contains:

- `id`
- `label`
- `matcher` function

The matcher function checks whether a movie belongs to the selected time category.

Filtering rules used in the project:

- `New` means movies released in `2022 or later`
- `Old` means movies released before `2010`
- `2020-2026` means movies released from `2020` to `2026`
- `2010-2020` means movies released from `2010` to `2020`

### 5. Rating Selection

The third step uses the `ratingFilters` array in `script.js`.
Each movie includes a numeric rating value on a 10-point scale.

Rating rules used in the project:

- `8+` means rating `8.0` and above
- `7-7.9` means rating from `7.0` to `7.9`
- `6-6.9` means rating from `6.0` to `6.9`
- `Below 6` means rating lower than `6.0`

### 6. Recommendation Logic

The main filtering logic is handled by the `getFilteredMovies()` function.

Working process:

1. Check whether language, genre, period, and rating are selected
2. Get the movie list for the selected language and selected genre
3. Find the selected period filter
4. Find the selected rating filter
5. Apply both matcher functions to the movie list
6. Return the filtered movie recommendations

### 7. Displaying Results

The `renderResults()` function updates the result area dynamically.

It handles these cases:

- No language selected
  Shows a message asking the user to start with language selection

- No genre selected
  Shows a message asking the user to choose a genre after selecting a language

- Genre selected but no period selected
  Shows a message asking the user to choose a period

- Genre and period selected but no rating selected
  Shows a message asking the user to choose a rating

- All selections completed
  Displays matching movie cards with year, rating, title, and description

### 8. Reset Functionality

The `Reset` button clears:

- selected language
- selected genre
- selected period
- selected rating
- current recommendations

After reset, the page returns to its initial state.

## Responsive Design

The project is responsive and works on both desktop and mobile screens.

In `style.css`:

- Grid layouts change to single-column layout on smaller screens
- Buttons become full width on mobile devices
- Spacing and card sizes adjust for better readability

## Advantages of This Implementation

- Easy to understand
- No backend required
- Easy to run inside VS Code
- Easy to expand by adding more movie genres or movies
- Clean separation between structure, style, and logic

## Future Improvements

This project can be improved further by adding:

- Search by movie name
- Movie posters
- Ratings and reviews
- More genres
- Backend database support
- User login and saved preferences

## Conclusion

This implementation provides a simple and interactive movie recommendation system.
It follows a guided language-to-rating selection flow and displays recommendations instantly using JavaScript-based filtering.
