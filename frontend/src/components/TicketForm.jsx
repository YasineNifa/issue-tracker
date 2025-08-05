import React, { useState } from "react";
import { Formik } from "formik";
import * as yup from "yup";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import useRequestResource from "../hooks/useRequestResource";

const validationSchema = yup.object({
  title: yup
    .string()
    .required("Name is required")
    .max(100, "Max length is 100"),
  description: yup.string(),
  status: yup.number(),
});

export default function TicketForm({ onTicketAction }) {
  const { addResource } = useRequestResource({
    endpoint: "tickets",
    resourceLabel: "Ticket",
  });

  const [initialValues, setInitialValues] = useState({
    name: "",
    description: "",
    status: 1,
  });

  const callbackSuccess = () => {
    onTicketAction();
    setInitialValues({
      title: "",
      description: "",
      status: 1,
    });
  };
  const handleSubmit = async (values) => {
    addResource(values, callbackSuccess);
  };

  return (
    <Formik
      onSubmit={handleSubmit}
      initialValues={initialValues}
      validationSchema={validationSchema}
      enableReinitialize={true}
    >
      {(formik) => {
        return (
          <form
            onSubmit={formik.handleSubmit}
            className="bg-white p-4 rounded-lg shadow"
          >
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <div className="sm:col-span-4">
                  <label
                    htmlFor="title"
                    className="block text-sm/6 font-medium text-gray-900"
                  >
                    title
                  </label>
                  <div className="mt-2">
                    <div
                      className={`flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 focus-within:outline-2 focus-within:-outline-offset-2 ${
                        formik.touched.title && formik.errors.title
                          ? "outline-red-500 focus-within:outline-red-500"
                          : "outline-gray-300 focus-within:outline-indigo-600"
                      }`}
                    >
                      <input
                        id="title"
                        name="title"
                        type="text"
                        placeholder="title"
                        className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                        {...formik.getFieldProps("title")}
                      />
                    </div>
                  </div>
                </div>
                {formik.touched.title && formik.errors.title && (
                  <p className="mt-2 text-sm text-red-600">
                    {formik.errors.title}
                  </p>
                )}
              </div>

              <div className="col-span-full">
                <label
                  htmlFor="description"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  description
                </label>
                <div className="mt-2">
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    {...formik.getFieldProps("description")}
                  />
                </div>
                <p className="mt-3 text-sm/6 text-gray-600">
                  Write a few sentences to description the ticket.
                </p>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="status"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  status
                </label>
                <div className="mt-2 grid grid-cols-1">
                  <select
                    id="status"
                    name="status"
                    autoComplete="status-name"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    {...formik.getFieldProps("status")}
                  >
                    <option value="1">To Do</option>
                    <option value="2">In Progress</option>
                    <option value="3">Done</option>
                  </select>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-x-6">
              <button
                type="button"
                className="text-sm/6 font-semibold text-gray-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Save
              </button>
            </div>
          </form>
        );
      }}
    </Formik>
  );
}

// // src/components/TicketForm.js
// import React, { useState } from 'react';
// import api from '../api';

// function TicketForm({ onTicketAction }) {
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!title) return;
//     await api.post('/tickets/', { title, description, status: 1 });
//     setTitle('');
//     setDescription('');
//     onTicketAction();
//   };

//   return (
//     <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow">
//       <div className="mb-4">
//         <label htmlFor="title" className="block text-gray-700 font-bold mb-2">Title</label>
//         <input
//           type="text"
//           id="title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//         />
//       </div>
//       <div className="mb-4">
//         <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Description</label>
//         <textarea
//           id="description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//         />
//       </div>
//       <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
//         Create Ticket
//       </button>
//     </form>
//   );
// }
// export default TicketForm;
