# Quickstart: Local Development

This guide provides instructions for setting up and running the Docusaurus project locally.

## Prerequisites

- [Node.js](https://nodejs.org/) (version 18.x or higher)
- [Yarn](https://yarnpkg.com/) (or npm)

## Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies**:
    From the project root directory, run:
    ```bash
    yarn install
    ```
    This will install Docusaurus and all other necessary packages.

## Running the Development Server

1.  **Start the server**:
    Run the following command from the project root:
    ```bash
    yarn start
    ```

2.  **View the site**:
    The command will build the site and start a development server, usually at `http://localhost:3000`. Open this URL in your browser to see the live-preview of the textbook.

    The site will automatically reload if you make changes to the source files (e.g., editing a chapter's Markdown file).

## Project Structure

- **`/docs`**: Contains all the Markdown files for the textbook chapters. This is where content creation happens.
- **`/docusaurus.config.js`**: The main configuration file for the site, including sidebar navigation.
- **`/src/pages`**: For any custom React pages.
- **`/static`**: For static assets like images and diagrams.
