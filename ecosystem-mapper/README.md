# Ecosystem Mapper

A comprehensive web application for geographic communities to map their economic ecosystem and create strategic plans for sustainable development by 2050.

## Features

- **Stakeholder Inventory**: Track individuals, initiatives, and institutions making impact
- **Impact Assessment**: Measure and visualize the outsized impact of ecosystem players
- **Strategic Planning**: Create collaborative roadmaps and strategic plans
- **Collaboration Tools**: Enable community cooperation on economic development
- **Data Visualization**: Interactive maps and charts for ecosystem analysis
- **Timeline Management**: Plan and track progress towards 2050 goals

## Tech Stack

### Frontend
- React with TypeScript
- Material-UI for modern UI components
- Redux Toolkit for state management
- Recharts for data visualization
- React Router for navigation

### Backend
- Node.js with Express
- MongoDB for data persistence
- JWT authentication
- RESTful API architecture

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env` in the server directory
   - Update with your MongoDB connection string and JWT secret

5. Run the development servers:
   
   Backend:
   ```bash
   cd server
   npm run dev
   ```
   
   Frontend:
   ```bash
   cd client
   npm start
   ```

The application will be available at `http://localhost:3000`

## Usage

1. **Community Setup**: Create your community profile and define geographic boundaries
2. **Add Stakeholders**: Input individuals, initiatives, and institutions
3. **Assess Impact**: Rate and document the impact of each stakeholder
4. **Strategic Planning**: Create roadmaps and action plans
5. **Collaborate**: Invite community members to contribute and refine plans
6. **Track Progress**: Monitor implementation and adjust strategies

## Contributing

We welcome contributions from the community! Please see our contributing guidelines for more information.

## License

This project is licensed under the MIT License.