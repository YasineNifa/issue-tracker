// // src/App.js
// import React, { useState, useEffect } from "react";
// import api from "./api";
// import TicketList from "./components/TicketList";
// import TicketForm from "./components/TicketForm";

// function App() {
//   const [endpoint, setEndpoint] = useState("/tickets/");
//   const [data, setData] = useState(null);

//   const fetchTickets = async () => {
//     const response = await api.get(`${endpoint}`);
//     setData(response.data);
//   };

//   useEffect(() => {
//     fetchTickets();
//   }, []);

//   useEffect(() => {
//     fetchTickets();
//   }, [endpoint]);

//   const handleNextPage = () => {
//     if (data.next) {
//       setEndpoint(data.next);
//     }
//   };

//   const handlePrevPage = () => {
//     if (data.previous) {
//       setEndpoint(data.previous);
//     }
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <header className="bg-blue-600 text-white p-4 shadow-md">
//         <h1 className="text-2xl font-bold">Issue Tracker</h1>
//       </header>
//       <main className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
//         <div className="md:col-span-2">
//           <h2 className="text-xl font-semibold mb-4">Tickets</h2>
//           <TicketList
//             data={data}
//             onTicketAction={fetchTickets}
//             onNextPage={handleNextPage}
//             onPrevPage={handlePrevPage}
//           />
//         </div>
//         <div>
//           <h2 className="text-xl font-semibold mb-4">New Ticket</h2>
//           <TicketForm onTicketAction={fetchTickets} />
//         </div>
//       </main>
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect } from "react";
// import api from "./api";
// import TicketList from "./components/TicketList";
// import TicketForm from "./components/TicketForm";
// import TicketFilters from "./components/TicketFilters";

// function App() {
//   const [endpoint, setEndpoint] = useState("/tickets/");
//   const [data, setData] = useState(null);

//   const fetchTickets = async (url) => {
//     const response = await api.get(url);
//     setData(response.data);
//   };

//   useEffect(() => {
//     fetchTickets(endpoint);
//   }, [endpoint]);

//   const handleNextPage = () => {
//     if (data.next) {
//       setEndpoint(data.next.replace("http://localhost:8000/api", ""));
//     }
//   };

//   const handlePrevPage = () => {
//     if (data.previous) {
//       setEndpoint(data.previous.replace("http://localhost:8000/api", ""));
//     }
//   };

//   const handleApplyFilters = (filters) => {
//     const params = new URLSearchParams();
//     if (filters.search) {
//       params.append("search", filters.search);
//     }
//     if (filters.status) {
//       params.append("status", filters.status);
//     }
//     setEndpoint(`/tickets/?${params.toString()}`);
//   };

//   const handleTicketAction = () => {
//     fetchTickets(endpoint);
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <header className="bg-blue-600 text-white p-4 shadow-md">
//         <h1 className="text-2xl font-bold">Issue Tracker</h1>
//       </header>
//       <main className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
//         <div className="md:col-span-2">
//           <TicketFilters onApplyFilters={handleApplyFilters} />
//           <h2 className="text-xl font-semibold mb-4">Tickets</h2>
//           <TicketList
//             data={data}
//             onTicketAction={handleTicketAction}
//             onNextPage={handleNextPage}
//             onPrevPage={handlePrevPage}
//           />
//         </div>
//         <div>
//           <h2 className="text-xl font-semibold mb-4">New Ticket</h2>
//           <TicketForm onTicketAction={handleTicketAction} />
//         </div>
//       </main>
//     </div>
//   );
// }

// export default App;

// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./utils/ProtectedRoute"; // We will create this
import IssueTrackerPage from "./pages/IssueTrackerPage"; // The original App content

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/*" // Match all other routes
        element={
          <ProtectedRoute>
            <IssueTrackerPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
