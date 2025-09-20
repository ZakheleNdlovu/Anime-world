# Anime Explorer

A sleek and modern web application for discovering and exploring anime. Built with vanilla HTML, CSS, and JavaScript, this project leverages the [Jikan API](https://jikan.moe/) to provide up-to-date information on a vast library of anime series, movies, and OVAs.

 <!-- It's a good idea to add a screenshot of your project here -->

## ✨ Features

-   **Dynamic Search:** Quickly find any anime by title.
-   **Advanced Filtering:** Filter results by type (TV series, movies, OVA, etc.).
-   **Detailed View:** Click on any anime to see a detailed page with synopsis, score, genres, studios, and more.
-   **Pagination:** Easily navigate through search results and lists.
-   **Responsive Design:** A beautiful and functional user interface that works on all devices, from desktops to mobile phones.
-   **Loading State:** A clean loader indicates when data is being fetched from the API.
-   **Error Handling:** Gracefully handles API errors and displays user-friendly messages.


## 🛠️ Technologies Used

-   **HTML5:** For the basic structure of the web pages.
-   **CSS3:** For styling, including Flexbox, Grid, custom properties, and animations for a modern look and feel.
-   **JavaScript (ES6+):** For all the dynamic functionality, including API calls (`fetch`), DOM manipulation, and event handling.
-   **Jikan API:** The unofficial MyAnimeList API used as the data source for all anime information.

## 📂 Project Structure

```
AnimeWorld/
├── index.html      # Main HTML file
├── style.css       # All CSS styles
├── script.js       # All JavaScript logic
└── README.md       # Project documentation
```

## 🔧 Getting Started

To run this project locally, follow these simple steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd AnimeWorld
    ```

3.  **Open `index.html` in your browser:**

    You can simply double-click the `index.html` file, or if you have a live server extension (like Live Server in VS Code), you can use that to open it.

    And that's it! The application should be running in your local browser.

## 💡 How It Works

The application is a single-page app (SPA) that dynamically renders content using JavaScript.

1.  **Initial Load:** On page load (`DOMContentLoaded`), it fetches the most popular anime from the Jikan API and displays them in a grid.
2.  **Search/Filter:** When a user searches or applies a filter, a new API request is made with the specified query parameters. The anime grid is then cleared and repopulated with the new results.
3.  **Pagination:** The "Previous" and "Next" buttons increment or decrement a `currentPage` variable and trigger a new API fetch for that page.
4.  **Details View:** Clicking the "View Details" button on an anime card triggers a fetch to a specific anime endpoint using its ID. The main grid is hidden, and the detailed view is populated with the response data and displayed. The "Back" button simply toggles the visibility of the grid and detail sections.


*Data provided by the Jikan API. This is an unofficial API for MyAnimeList.*
