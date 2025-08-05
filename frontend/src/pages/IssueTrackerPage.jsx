// src/pages/IssueTrackerPage.js
import React, { useState, useEffect, useContext } from "react";
import api from "../api";
import TicketList from "../components/TicketList";
import TicketForm from "../components/TicketForm";
import TicketFilters from "../components/TicketFilters";
import AuthContext from "../context/AuthContext.jsx";

function IssueTrackerPage() {
  const [endpoint, setEndpoint] = useState("/tickets/");
  const [data, setData] = useState(null);
  const { user, logoutUser } = useContext(AuthContext);

  const fetchTickets = async (url) => {
    try {
      const response = await api.get(url);
      setData(response.data);
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
      // If token is invalid, it might be wise to log the user out
      if (error.response && error.response.status === 401) {
        logoutUser();
      }
    }
  };

  useEffect(() => {
    fetchTickets(endpoint);
  }, [endpoint]);

  const handleNextPage = () => {
    if (data && data.next) {
      // Extract the relative path from the full URL provided by DRF
      const nextPath = new URL(data.next).pathname + new URL(data.next).search;
      setEndpoint(nextPath);
    }
  };

  const handlePrevPage = () => {
    if (data && data.previous) {
      const prevPath =
        new URL(data.previous).pathname + new URL(data.previous).search;
      setEndpoint(prevPath);
    }
  };

  const handleApplyFilters = (filters) => {
    const params = new URLSearchParams();
    if (filters.search) {
      params.append("search", filters.search);
    }
    if (filters.status) {
      params.append("status", filters.status);
    }
    setEndpoint(`/tickets/?${params.toString()}`);
  };

  const handleTicketAction = () => {
    fetchTickets(endpoint);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-bold">Issue Tracker</h1>
        {/* 👇 Display user info and logout button */}
        <div className="flex items-center">
          {user && <span className="mr-4">Hello, {user.username}</span>}
          <button
            onClick={logoutUser}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <TicketFilters onApplyFilters={handleApplyFilters} />
          <h2 className="text-xl font-semibold mb-4">Tickets</h2>
          <TicketList
            data={data}
            onTicketAction={handleTicketAction}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">New Ticket</h2>
          <TicketForm onTicketAction={handleTicketAction} />
        </div>
      </main>
    </div>
  );
}

export default IssueTrackerPage;
