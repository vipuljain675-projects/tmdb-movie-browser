# 🎬 Movie App

A dynamic web application built using HTML, CSS, and vanilla JavaScript that fetches and displays movie data from The Movie Database (TMDb) API. It features a dark-themed, responsive interface, movie ratings, overviews, and a search function.

## ✨ Features

* **Dynamic Movie Cards:** Displays popular and highly-rated movies upon loading.
* **Search Functionality:** Users can search for movies by title.
* **Rating Visualization:** Movie ratings are color-coded (Green for great, Orange for average, Red for poor).
* **Overview Hover Effect:** A CSS-based hover effect reveals the movie synopsis.
* **Dynamic Details:** Shows the **release year** and **original language** on the card.
* **Robust UX:** Includes a **placeholder image** for movies missing posters and a **"No Results" message** for failed searches.
* **Simulated Ticket Prices:** A functional button on each card reveals simulated ticket prices for different days of the week.

## 🛠️ Technologies Used

| Technology | Description |
| :--- | :--- |
| **HTML5** | Application structure and elements. |
| **CSS3** | Styling, dark theme, and movie card hover effects. |
| **Vanilla JavaScript** | DOM manipulation, fetching data, and all application logic. |
| **TMDb API** | Source for movie titles, ratings, posters, and overviews. |

## 🚀 Getting Started

To view or run this project locally, follow these steps:

### Prerequisites

You need a modern web browser (Chrome, Firefox, Edge, etc.).

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    ```
2.  **Navigate to the Project Directory:**
    ```bash
    cd movie-app
    ```
3.  **Open in Browser:** Open the `index.html` file directly in your web browser.

    *(Since this project uses client-side JavaScript to fetch data, no local server is required.)*

## 🔑 API Key

This project uses a public sample API key embedded in the `script.js` file: `3fd2be6f0c70a2a598f084ddfb75487c`.

**Note:** For real-world production applications, you should **never** hardcode API keys directly into client-side code. This is done here for simplicity in a public project.

If the hardcoded key stops working, you will need to:

1.  Sign up for an account at [The Movie Database (TMDb)](https://www.themoviedb.org/).
2.  Generate your own API key.
3.  Replace all occurrences of the sample key in `script.js` with your new key.

## 📄 Code Structure

| File | Description |
| :--- | :--- |
| `index.html` | The main HTML structure, including links to CSS and JS. |
| `style.css` | All styling, including the dark theme and responsive design. |
| `script.js` | Contains all logic: API fetching, movie rendering, search handling, rating color logic, and ticket price simulation. |

## 💡 Future Enhancements

* Add a dropdown menu to **filter movies by genre**.
* Implement **pagination** to load more movies.
* Allow users to view **movie trailers** (requires a second API call).
* Use local storage to save **favorite movies**.

---
## 🧑‍💻 Author

* **[Your Name/GitHub Username]** - Initial work