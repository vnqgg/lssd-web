# Los Santos Sheriff's Department Website

Welcome to the Los Santos Sheriff's Department website project. This project is designed to provide an online presence for the law enforcement department within the FiveM community. Below you will find an overview of the project structure, features, and setup instructions.

## Project Structure

```
los-santos-sheriffs-department
├── src
│   ├── pages
│   │   ├── index.html        # Homepage with an overview and links
│   │   ├── about.html        # Information about the department
│   │   ├── roster.html       # Roster of law enforcement officers
│   │   ├── embeds.html       # Page for embedding Google Spreadsheet data
│   │   └── contact.html      # Contact information and form
│   ├── components
│   │   ├── header.html       # Header section for all pages
│   │   ├── nav.html          # Navigation menu
│   │   └── footer.html       # Footer section for all pages
│   ├── assets
│   │   ├── css
│   │   │   └── styles.css    # CSS styles for the website
│   │   └── js
│   │       ├── main.js       # Main JavaScript functionality
│   │       └── embed.js      # JavaScript for embedding content
│   └── data
│       └── links.json        # JSON file with various links
├── package.json               # npm configuration file
├── .gitignore                 # Files to ignore in version control
└── README.md                  # Project documentation
```

## Features

- **Multiple Pages**: The website includes several pages such as Home, About, Roster, Embeds, and Contact.
- **Embedded Content**: The embeds page allows for the integration of Google Spreadsheet data and other relevant content.
- **Dynamic Links**: Links related to the department are stored in a JSON file and can be dynamically loaded into the website.
- **Responsive Design**: The website is styled with CSS to ensure a user-friendly experience across devices.

## Setup Instructions

1. **Clone the Repository**: Use `git clone <repository-url>` to clone the project to your local machine.
2. **Install Dependencies**: Navigate to the project directory and run `npm install` to install any required dependencies listed in `package.json`.
3. **Run the Project**: Use a local server to run the project. You can use tools like Live Server in VS Code or any other local server setup.
4. **Access the Website**: Open your web browser and navigate to `http://localhost:<port>` to view the website.

## Contribution

Feel free to contribute to this project by submitting issues or pull requests. Your feedback and suggestions are welcome!

## License

This project is open-source and available under the MIT License.