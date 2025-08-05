import { useCallback, useContext, useState } from "react";
import axios from "axios";
import { useSnackbar } from "notistack";
import formatHttpApiError from "../helpers/formatHttpApiError";
import LoadingContext from "../context/loadingContext";
// import getCommonOptions from "../helpers/axios/getCommonOptions";

export default function useRequestResource({ endpoint, resourceLabel }) {
  const [resources, setResources] = useState({ results: [] });
  const [resource, setResource] = useState(null);
  const [error, setError] = useState(null);
  const { enqueueSnackbar } = useSnackbar();
  const loadingCtx = useContext(LoadingContext);
  const { setLoading } = loadingCtx;

  const handleError = useCallback(
    (err) => {
      const formattedError = formatHttpApiError(err);
      enqueueSnackbar(formattedError);
      setError(formattedError);
      setLoading(false);
    },
    [enqueueSnackbar, setError, setLoading]
  );

  const getResources = useCallback(() => {
    setLoading(true);
    axios
      .get(`http://localhost:8000/api/${endpoint}/`) //, getCommonOptions()
      .then((res) => {
        setLoading(false);
        if (res.data.results) {
          setResources(res.data);
        } else {
          setResources({
            results: res.data,
          });
        }
      })
      .catch(handleError);
  }, [endpoint, setLoading]);

  const addResource = useCallback(
    (values, successCallback) => {
      setLoading(true);
      axios
        .post(
          `http://localhost:8000/api/${endpoint}/`,
          values
          //   getCommonOptions()
        )
        .then(() => {
          setLoading(false);
          console.log("Ticket");
          enqueueSnackbar(`${resourceLabel} added`);
          console.log("added");

          if (successCallback) {
            successCallback();
          }
        })
        .catch(handleError);
    },
    [endpoint, resourceLabel, enqueueSnackbar, setLoading]
  );

  const getResource = useCallback(
    (id) => {
      setLoading(true);
      axios
        .get(`http://localhost:8000/api/${endpoint}/${id}/`) //, getCommonOptions()
        .then((res) => {
          setLoading(false);
          setResource(res.data);
        })
        .catch(handleError);
    },
    [endpoint, setLoading]
  );

  const updateResource = useCallback(
    (id, values, successCallback) => {
      setLoading(true);
      axios
        .patch(
          `http://localhost:8000/api/${endpoint}/${id}/`,
          values
          //   getCommonOptions()
        )
        .then(() => {
          setLoading(false);
          enqueueSnackbar(`${resourceLabel} updated`);
          if (successCallback) {
            successCallback();
          }
        })
        .catch(handleError);
    },
    [endpoint, enqueueSnackbar, resourceLabel, setLoading]
  );

  const deleteResource = useCallback(
    (id, successCallback) => {
      setLoading(true);
      axios
        .delete(
          `http://localhost:8000/api/${endpoint}/${id}/`
          //   getCommonOptions()
        )
        .then(() => {
          setLoading(false);
          enqueueSnackbar(`${resourceLabel} deleted`);
          const newRes = {
            results: resources.results.filter((res) => res.id !== id),
          };
          setResources(newRes);
          if (successCallback) {
            successCallback();
          }
        })
        .catch(handleError);
    },
    [endpoint, resources, enqueueSnackbar, resourceLabel, setLoading]
  );

  return {
    resources,
    getResources,
    addResource,
    resource,
    getResource,
    updateResource,
    deleteResource,
    error,
  };
}
