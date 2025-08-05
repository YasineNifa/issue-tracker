// // src/components/TicketList.js
// import React from "react";
// import useRequestResource from "../hooks/useRequestResource";

// const statusStyles = {
//   1: "bg-red-200 text-red-800",
//   2: "bg-yellow-200 text-yellow-800",
//   3: "bg-green-200 text-green-800",
// };

// function TicketList({ tickets, onTicketAction }) {
//   const { updateResource, deleteResource } = useRequestResource({
//     endpoint: "tickets",
//     resourceLabel: "Ticket",
//   });
//   const handleStatusChange = async (ticket, newStatus) => {
//     updateResource(ticket.id, { ...ticket, status: newStatus }, onTicketAction);
//   };

//   const handleDelete = async (id) => {
//     deleteResource(id, onTicketAction);
//   };

//   return (
//     <div className="space-y-4">
//       {tickets.map((ticket) => (
//         <div
//           key={ticket.id}
//           className="flex items-center justify-between space-x-4"
//         >
//           <div
//             key={ticket.id}
//             className="bg-white p-4 rounded-lg shadow flex-1"
//           >
//             <div className="flex justify-between items-start">
//               <div>
//                 <h3 className="font-bold text-lg">{ticket.title}</h3>
//                 <p className="text-gray-600">{ticket.description}</p>
//               </div>
//               <select
//                 value={ticket.status}
//                 onChange={(e) => handleStatusChange(ticket, e.target.value)}
//                 className={`p-1 rounded text-sm font-semibold ${
//                   statusStyles[ticket.status]
//                 }`}
//               >
//                 <option value="1">To Do</option>
//                 <option value="2">In Progress</option>
//                 <option value="3">Done</option>
//               </select>
//             </div>
//           </div>
//           <div>
//             <button
//               type="button"
//               className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//             >
//               Edit
//             </button>
//             <button
//               type="button"
//               className="ml-3 rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
//               onClick={() => handleDelete(ticket.id)}
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default TicketList;

// src/components/TicketList.js
import React from "react";
import useRequestResource from "../hooks/useRequestResource";

const statusStyles = {
  1: "bg-red-200 text-red-800",
  2: "bg-yellow-200 text-yellow-800",
  3: "bg-green-200 text-green-800",
};

function TicketList({ data, onTicketAction, onNextPage, onPrevPage }) {
  const { results, count, next, previous } = data || {};

  const { updateResource, deleteResource } = useRequestResource({
    endpoint: "tickets",
    resourceLabel: "Ticket",
  });

  const handleStatusChange = async (ticket, newStatus) => {
    updateResource(ticket.id, { ...ticket, status: newStatus }, onTicketAction);
  };

  const handleDelete = async (id) => {
    deleteResource(id, onTicketAction);
  };

  return (
    <div className="space-y-4">
      {results?.map((ticket) => (
        <div
          key={ticket.id}
          className="flex items-center justify-between space-x-4"
        >
          <div
            key={ticket.id}
            className="bg-white p-4 rounded-lg shadow flex-1"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">{ticket.title}</h3>
                <p className="text-gray-600">{ticket.description}</p>
              </div>
              <select
                value={ticket.status}
                onChange={(e) => handleStatusChange(ticket, e.target.value)}
                className={`p-1 rounded text-sm font-semibold ${
                  statusStyles[ticket.status]
                }`}
              >
                <option value="1">To Do</option>
                <option value="2">In Progress</option>
                <option value="3">Done</option>
              </select>
            </div>
          </div>
          <div>
            <button
              type="button"
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Edit
            </button>
            <button
              type="button"
              className="ml-3 rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500"
              onClick={() => handleDelete(ticket.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Total Tickets: <span className="font-medium">{count || 0}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onPrevPage}
            disabled={!previous}
            className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={onNextPage}
            disabled={!next}
            className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketList;
