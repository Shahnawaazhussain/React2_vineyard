//Book Explorer
A simplified book catalog application built with React. This project allows users to browse a collection of books and view specific details for each entry using dynamic routing.

//Problem Statement
The goal of this project was to create a functional React application that manages a list of data and provides a seamless navigation experience between a high-level list view and a detailed individual view. Key challenges included implementing client-side routing and managing state/parameters using the React Router library.

//Features
- Book Listing: Displays a collection of book titles using the .map() method.  

- Dynamic Routing: Utilizes react-router-dom to handle navigation between the catalog and detail pages.  

- Detailed View: Shows specific information (Author, Description, and Image) for a selected book based on its ID.  

- Read More Navigation: Includes a specialized button for each book that navigates users to the full details page.

//Workflow
1. Data Architecture: Created a centralized array of book objects containing id, title, author, short description, and imageUrl.  

2. Routing Setup: Configured the BrowserRouter in App.js with routes for the Home page (/) and the Detail page (/books/:id).  

3. Component Development:

- Developed a BookList component to render the catalog.  

- Developed a BookDetail component that extracts the id from the URL via useParams().

4. UI/UX: Styled the application using standard CSS to ensure a responsive and clean layout.  

//Technologies Used
- React (Functional Components & Hooks)  
- React Router Dom (Navigation & Routing)  
- CSS (Standard styling)