# User Stories

Welcome to the User Stories project! This is a marketing website built using Next.js 14, Tailwind CSS, and Sanity.io. The website serves as a platform for product professionals to connect, share knowledge, and participate in various events.

## Features

- **Responsive Design**: The website is fully responsive and optimized for various devices.
- **Dynamic Content**: Fetches events and speaker information from Sanity.io, allowing for easy updates and management.
- **Event Management**: Displays upcoming events, webinars, and conferences with detailed information.
- **Community Engagement**: Encourages users to join the community and participate in discussions and events.

## Getting Started

To get started with the User Stories project, follow these steps:

### Prerequisites

- Node.js (version 14 or later)
- npm or yarn
- Sanity CLI (for managing the Sanity studio)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd user-stories-site
   ```

2. Install the dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up the Sanity studio:

   Navigate to the `studio` directory and run:

   ```bash
   sanity install
   ```

4. Create a `.env` file based on the `.env.example` file and fill in your Sanity project details.

5. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The website will be available at `http://localhost:3000`.

## Folder Structure

- `src/app`: Contains the main application files, including pages and API routes.
- `src/components`: Contains reusable React components for the website.
- `src/lib`: Contains utility functions and configurations for Sanity.io.
- `src/styles`: Contains global styles and Tailwind CSS configurations.
- `studio`: Contains the Sanity studio configuration and schemas for managing content.

## Contributing

Contributions are welcome! If you have suggestions or improvements, please open an issue or submit a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.