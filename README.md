## Author
Msarra Albani

# Countries Explorer

A responsive React + TypeScript application for exploring countries around the world using the REST Countries API. 

The application allows users to browse countries, view detailed information, and keep track of countries they have viewing.

## Features

- Browse countries from REST Countries API
- Search countries by name
- Filter countries by region
- View country details
- Mark countries as visited
- Persist visited countries in localStorage
- View visited countries
- Filter and sort visited countries
- URL-based filters and sorting
- Loading, error and empty states
- Responsive design for mobile and desktop

## Country Details
- Dedicated page for each country
- View detailed country information:
	- Flag
	- Population
	- Region
	- Subregion
	- Capital
	- Languages
	- Currencies
	- Area
- Link to Google Maps

## Visited Countries
- Mark countries as visited
- Persist visited countries using localStorage
- View all visited countries
- Filter visited countries by region
- Sort visited countries alphabetically or by population


## User Experience
Responsive design for mobile and desktop
Loading states
Error handling
Empty states
URL-based filters and sorting
Reusable UI components


## Tech Stack

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- REST Countries API
- CSS

## Project Structure
src/
  api/
  components/
  hooks/
  pages/
  types/
  utilis/



## Installation

Clone the repository:
git clone <repository-url>

Navigate to the project:
cd countries-app

Install dependencies:
npm install

Start development server:
npm run dev

The application will be available at:
http://localhost:5173


## API

The application uses the REST Countries API:

https://restcountries.com

To reduce payload size and improve performance, only the required fields are requested from the API.

## Local Storage

Visited countries are stored locally in the browser using localStorage.

Example:

["SWE", "ITA", "JPN"]

## Design Decisions
- Separation between API layer, hooks, pages and UI components
- Reusable components for filters, badges and page layouts
- URL state for filters and sorting
- React Query used for server state management and caching
- Responsive mobile-first design

## Possible Future Improvements
- Additional UX improvements and more thoughtful design decisions based on user feedback and usability testing
- Unit and integration tests
- Skeleton loading states
- Country comparison feature
