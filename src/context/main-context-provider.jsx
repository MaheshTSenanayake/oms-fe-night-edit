import PropTypes from "prop-types";
import { useCallback, useMemo, useReducer } from "react";

import axios, { endpoints } from "../utils/axios";

import { MainContext } from "./main-context";

const initialState = {
  all_process: [],
  all_ovens: [],
  all_sensors: [],
  step_series: [],
  process_steps: [],
  busy_sensors: [],
  selected_oven: {},
  selected_sensor_for_delete: {},
  delete_sensor_dialog_open_state: false,
  add_new_sensor_loading_state: false,
  add_new_process_loading_state: false,
  edit_sensor_detail_loading: false,
  update_temperature_loading: false,
  add_new_oven_loading: false,
  stop_current_step_loading_state: "",
  start_next_step_loading_id: "",
  end_process_loading_id: "",
  remove_step_loading_id: "",
  filterParameter: null,
  add_new_oven_open_state: false,
  add_new_sensor_open_state: false,
  add_new_process_open_state: false,
  delete_sensor_loading_state: false,
  update_oven_temperature_open_state: false,
  view_sensor_open_state: false,
  next_step_dialog_open_state: false,
  selected_sensor: {},
  update_temperature_open_state: {},
  open_view_process_state: {},
  message_data: {},
  open_message_status: false,
  nextStepData: {},
};

const reducer = (state, action) => {
  if (action.type === "GET_ALL_PROCESS") {
    return {
      ...state,
      all_process: action.payload.processes,
      step_series: action.payload.stepSeries,
      process_steps: action.payload.steps,
      all_sensors: action.payload.all_sensors,
      all_ovens: action.payload.all_ovens,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "CLOSE_MESSAGE") {
    return {
      ...state,
      open_message_status: false,
      message_data: {},
    };
  }

  if (action.type === "OPEN_ADD_NEW_PROCESS") {
    return {
      ...state,
      add_new_process_open_state: true,
    };
  }

  if (action.type === "CLOSE_ADD_NEW_PROCESS") {
    return {
      ...state,
      add_new_process_open_state: false,
    };
  }

  if (action.type === "ADD_NEW_PROCESS") {
    return {
      ...state,
      add_new_process_open_state: false,
      add_new_process_loading_state: false,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "ADD_NEW_PROCESS_LOADING") {
    return {
      ...state,
      add_new_process_loading_state: action.payload,
    };
  }

  if (action.type === "GET_ALL_OVENS") {
    return {
      ...state,
      all_ovens: action.payload,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "OPEN_ADD_NEW_OVEN") {
    return {
      ...state,
      add_new_oven_open_state: true,
    };
  }

  if (action.type === "CLOSE_ADD_NEW_OVEN") {
    return {
      ...state,
      add_new_oven_open_state: false,
    };
  }

  if (action.type === "OPEN_UPDATE_OVEN_TEMPERATURE") {
    return {
      ...state,
      update_oven_temperature_open_state: true,
      selected_oven: action.payload,
    };
  }

  if (action.type === "CLOSE_UPDATE_OVEN_TEMPERATURE") {
    return {
      ...state,
      update_oven_temperature_open_state: false,
      selected_oven: "",
    };
  }

  if (action.type === "CHANGE_TEMPERATURE") {
    const updatedList = state.all_ovens.map((oven) => {
      if (action.payload.oven_id === oven.oven_id) {
        return action.payload;
      } else {
        return oven;
      }
    });
    return {
      ...state,
      update_oven_temperature_open_state: false,
      all_ovens: updatedList,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
      update_temperature_loading: false,
    };
  }

  if (action.type === "UPDATE_TEMPERATURE_LOADING") {
    return {
      ...state,
      update_temperature_loading: true,
    };
  }

  if (action.type === "ADD_NEW_OVEN") {
    return {
      ...state,
      add_new_oven_open_state: false,
      all_ovens: [...state.all_ovens, action.payload],
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
      add_new_oven_loading: false,
    };
  }

  if (action.type === "ADD_NEW_OVEN_LOADING") {
    return {
      ...state,
      add_new_oven_loading: true,
    };
  }

  if (action.type === "GET_ALL_SENSORS") {
    return {
      ...state,
      all_sensors: action.payload,
      step_series: action.payload.stepSeries,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "OPEN_ADD_NEW_SENSOR") {
    return {
      ...state,
      add_new_sensor_open_state: true,
    };
  }

  if (action.type === "CLOSE_ADD_NEW_SENSOR") {
    return {
      ...state,
      add_new_sensor_open_state: false,
    };
  }

  if (action.type === "ADD_NEW_SENSOR_LOADING")
    return {
      ...state,
      add_new_sensor_loading_state: action.payload,
    };

  if (action.type === "SAVE_SENSOR_DATA") {
    return {
      ...state,
      all_sensors: [...state.all_sensors, action.payload],
      add_new_sensor_open_state: false,
      add_new_sensor_loading_state: false,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "END_PROCESS") {
    return {
      ...state,
      end_process_loading_id: "",
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "OPEN_VIEW_PROCESS") {
    return {
      ...state,
      open_view_process_state: {
        status: true,
        process: action.payload,
      },
    };
  }

  if (action.type === "GET_PENDING_PROCESS") {
    const sensorIds = action.payload.map((process) => process.sensor_id);
    return {
      ...state,
      busy_sensors: sensorIds,
    };
  }

  if (action.type === "SENSOR_IN_PROGRESS") {
    return {
      ...state,
      message_data: { message: action.message, severity: "error" },
      open_message_status: true,
    };
  }

  if (action.type === "CLOSE_VIEW_PROCESS") {
    return {
      ...state,
      open_view_process_state: {},
    };
  }

  if (action.type === "VIEW_SENSOR_OPEN") {
    return {
      ...state,
      view_sensor_open_state: true,
      selected_sensor: action.payload,
    };
  }

  if (action.type === "VIEW_SENSOR_CLOSE") {
    return {
      ...state,
      view_sensor_open_state: false,
      selected_sensor: {},
    };
  }

  if (action.type === "EDIT_SENSOR_DETAIL") {
    const updatedList = state.all_sensors.map((sensor) => {
      if (sensor.sensor_id === action.payload.sensor_id) {
        return action.payload;
      } else {
        return sensor;
      }
    });
    return {
      ...state,
      all_sensors: updatedList,
      view_sensor_open_state: false,
      selected_sensor: {},
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
      edit_sensor_detail_loading: false,
    };
  }

  if (action.type === "EDIT_SENSOR_DETAIL_LOADING") {
    return {
      ...state,
      edit_sensor_detail_loading: true,
    };
  }

  if (action.type === "FILTER_BY_SEARCH_TERMS") {
    return {
      ...state,
      all_process: action.payload,
    };
  }

  if (action.type === "FILTER_BY_SENSOR_SEARCH_TERMS") {
    return {
      ...state,
      all_sensors: action.payload,
    };
  }

  if (action.type === "DELETE_SENSOR_DIALOG_OPEN") {
    return {
      ...state,
      selected_sensor_for_delete: action.payload,
      delete_sensor_dialog_open_state: true,
    };
  }

  if (action.type === "DELETE_SENSOR_DIALOG_CLOSE") {
    return {
      ...state,
      selected_sensor_for_delete: {},
      delete_sensor_dialog_open_state: false,
    };
  }

  if (action.type === "DELETE_SENSOR_LOADING") {
    return {
      ...state,
      delete_sensor_loading_state: true,
    };
  }

  if (action.type === "DELETE_SENSOR") {
    return {
      ...state,
      delete_sensor_loading_state: false,
      selected_sensor_for_delete: {},
      delete_sensor_dialog_open_state: false,
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "FILTER_BY_FILTER_PARAMETERS") {
    return {
      ...state,
      filterParameter: action.payload,
    };
  }

  if (action.type === "STOP_CURRENT_PROCESS") {
    const updatedProcess = state.all_process.map((process) => {
      if (process.process_id === action.payload.process_id) {
        return {
          ...process,
          Process_Steps: process.Process_Steps.map((step) => {
            if (step.process_step_id === action.payload.process_step_id) {
              return action.payload;
            } else {
              return step;
            }
          }),
        };
      } else {
        return process;
      }
    });
    return {
      ...state,
      all_process: updatedProcess,
      stop_current_step_loading_state: "",
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
    };
  }

  if (action.type === "STOP_CURRENT_STEP_LOADING") {
    return {
      ...state,
      stop_current_step_loading_state: action.payload,
    };
  }

  if (action.type === "START_NEXT_STEP") {
    const updatedProcess = state.all_process.map((process) => {
      if (process.process_id === action.payload.process_id) {
        return {
          ...process,
          Process_Steps: [...process.Process_Steps, action.payload],
        };
      } else {
        return process;
      }
    });
    return {
      ...state,
      all_process: updatedProcess,
      start_next_step_loading_id: "",
      message_data: { message: action.message, severity: "success" },
      open_message_status: true,
      next_step_dialog_open_state: false,
      nextStepData: {},
    };
  }

  if (action.type === "START_NEXT_STEP_LOADING") {
    return {
      ...state,
      start_next_step_loading_id: action.payload,
    };
  }

  if (action.type === "END_PROCESS_LOADING") {
    return {
      ...state,
      end_process_loading_id: action.payload,
    };
  }

  if (action.type === "REMOVE_ONE_STEP") {
    return {
      ...state,
      step_series: action.payload,
      message_data: { message: action.message, severity: "error" },
      open_message_status: true,
      remove_step_loading_id: "",
    };
  }

  if (action.type === "REMOVE_STEP_LOADING") {
    return {
      ...state,
      remove_step_loading_id: action.payload,
    };
  }

  if (action.type === "OPEN_NEXT_STEP_DIALOG") {
    return {
      ...state,
      nextStepData: action.payload,
      next_step_dialog_open_state: true,
    };
  }

  if (action.type === "CLOSE_NEXT_STEP_DIALOG") {
    return {
      ...state,
      nextStepData: {},
      next_step_dialog_open_state: false,
    };
  }

  return state;
};

export function MainContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const get_all_process = useCallback(async () => {
    try {
      const response = await axios.get(endpoints.user.all_process, {
        params: state.filterParameter,
      });
      const { data, message } = response;
      dispatch({
        type: "GET_ALL_PROCESS",
        payload: data,
        message: message,
      });
    } catch (error) {
      console.log("Failed to fetch process:", error);
    }
  }, [state.filterParameter]);

  const get_pending_process = useCallback(async () => {
    try {
      const response = await axios.get(endpoints.user.all_process);
      const { processes } = response.data;

      dispatch({
        type: "GET_PENDING_PROCESS",
        payload: processes,
      });
    } catch (error) {
      console.log("Failed to fetch process:", error);
    }
  }, []);

  const sensor_in_progress = useCallback(() => {
    dispatch({
      type: "SENSOR_IN_PROGRESS",
      message: "Sensor is in progress",
    });
  }, []);

  const close_message = useCallback(() => {
    dispatch({
      type: "CLOSE_MESSAGE",
    });
  }, []);

  const set_filter_parameters = useCallback((filterData) => {
    dispatch({
      type: "FILTER_BY_FILTER_PARAMETERS",
      payload: filterData,
    });
  }, []);

  const add_new_process_dialog_close = useCallback(() => {
    dispatch({
      type: "CLOSE_ADD_NEW_PROCESS",
    });
  }, []);

  const update_oven_temperature_dialog_open = useCallback((ovenData) => {
    dispatch({
      type: "OPEN_UPDATE_OVEN_TEMPERATURE",
      payload: ovenData,
    });
  }, []);

  const update_oven_temperature_dialog_close = useCallback(() => {
    dispatch({
      type: "CLOSE_UPDATE_OVEN_TEMPERATURE",
    });
  }, []);

  const get_all_ovens = useCallback(async () => {
    try {
      const response = await axios.get(endpoints.user.all_ovens);
      const { data, message } = response.data;

      dispatch({
        type: "GET_ALL_OVENS",
        payload: data,
        message: message,
      });
    } catch (error) {
      console.log("Failed to fetch ovens:", error);
    }
  }, []);

  const update_temperature = useCallback(async (ovenData) => {
    dispatch({ type: "UPDATE_TEMPERATURE_LOADING" });
    try {
      const response = await axios.put(
        endpoints.user.update_temperature,
        ovenData,
      );
      const { data, message } = response.data;
      dispatch({
        type: "CHANGE_TEMPERATURE",
        payload: data,
        message: message,
      });
    } catch (error) {
      console.log("Failed to update temperature", error);
    }
  }, []);

  const add_new_oven_dialog_open = useCallback(() => {
    dispatch({
      type: "OPEN_ADD_NEW_OVEN",
    });
  }, []);

  const add_new_oven_dialog_close = useCallback(() => {
    dispatch({
      type: "CLOSE_ADD_NEW_OVEN",
    });
  }, []);

  const add_new_oven = useCallback(async (ovenData) => {
    dispatch({ type: "ADD_NEW_OVEN_LOADING" });
    try {
      const response = await axios.post(endpoints.user.add_Oven, ovenData);
      const { new_oven, message } = response.data;

      dispatch({
        type: "ADD_NEW_OVEN",
        payload: new_oven,
        message: message,
      });
    } catch (error) {
      console.log("Failed to add ovens:", error);
    }
  }, []);

  const get_all_sensors = useCallback(async () => {
    try {
      const response = await axios.get(endpoints.user.all_sensors);
      const { sensorsData, message } = response.data;

      dispatch({
        type: "GET_ALL_SENSORS",
        payload: sensorsData,
        message: message,
      });
    } catch (error) {
      console.log("Failed to fetch sensors:", error);
    }
  }, []);

  const add_new_sensor_dialog_open = useCallback(() => {
    dispatch({
      type: "OPEN_ADD_NEW_SENSOR",
    });
  }, []);

  const add_new_sensor_dialog_close = useCallback(() => {
    dispatch({
      type: "CLOSE_ADD_NEW_SENSOR",
    });
  }, []);

  const add_new_sensor = useCallback(async (sensorData) => {
    dispatch({ type: "ADD_NEW_SENSOR_LOADING", payload: true });
    try {
      const response = await axios.post(endpoints.user.add_sensor, sensorData);
      const { new_sensor, message } = response.data;

      dispatch({
        type: "SAVE_SENSOR_DATA",
        payload: new_sensor,
        message: message,
      });
    } catch (error) {
      console.log("Failed to save sensor:", error);
      dispatch({ type: "ADD_NEW_SENSOR_LOADING", payload: false });
    }
  }, []);

  const add_new_process_dialog_open = useCallback(() => {
    get_all_ovens();
    get_all_sensors();

    dispatch({
      type: "OPEN_ADD_NEW_PROCESS",
    });
  }, [get_all_ovens, get_all_sensors]);

  const save_new_process = useCallback(
    async (processData) => {
      dispatch({ type: "ADD_NEW_PROCESS_LOADING", payload: true });
      const now = new Date();

      const startTime = now.toISOString();

      const completeProcessData = {
        workOrder: processData.work_order,
        status: "Pending",
        startTime: startTime,
        sensorId: processData.sensor_id,
        curingTime: processData.curingTime,
        ovenNumber: processData.oven_name,
        temperature: processData.temperature,
        machineNumber: processData.machine_number,
        selectedSteps: processData.selectedSteps,
      };

      try {
        const response = await axios.post(
          endpoints.user.add_process,
          completeProcessData,
        );
        const { message } = response.data;

        dispatch({
          type: "ADD_NEW_PROCESS",
          message: message,
        });
      } catch (error) {
        console.log("Failed to start process:", error);
      }
      get_all_process();
    },
    [get_all_process],
  );

  const end_process = useCallback(
    async (currentProcessData) => {
      dispatch({
        type: "END_PROCESS_LOADING",
        payload: currentProcessData.processId,
      });
      const now = new Date();
      const endTime = now.toISOString();

      const updateData = {
        processId: currentProcessData.processId,
        endTime: endTime,
        delay: currentProcessData.delay,
        curing_time: currentProcessData.curingTime,
      };

      try {
        const response = await axios.put(
          endpoints.user.end_process,
          updateData,
        );
        const { message } = response.data;

        dispatch({
          type: "END_PROCESS",
          message: message,
        });
      } catch (error) {
        console.log("Failed to end process:", error);
      }
      get_all_process();
    },
    [get_all_process],
  );

  const open_view_process = useCallback((process) => {
    dispatch({
      type: "OPEN_VIEW_PROCESS",
      payload: process,
    });
  }, []);

  const close_view_process = useCallback(() => {
    dispatch({
      type: "CLOSE_VIEW_PROCESS",
    });
  }, []);

  const view_sensor_dialog_open = useCallback((sensor) => {
    dispatch({
      type: "VIEW_SENSOR_OPEN",
      payload: sensor,
    });
  }, []);

  const view_sensor_dialog_close = useCallback(() => {
    dispatch({
      type: "VIEW_SENSOR_CLOSE",
    });
  }, []);

  const edit_sensor_detail = useCallback(
    async (sensorData) => {
      dispatch({ type: "EDIT_SENSOR_DETAIL_LOADING" });
      try {
        const response = await axios.put(
          endpoints.user.edit_sensor,
          sensorData,
        );
        const { updatedSensor, message } = response.data;

        dispatch({
          type: "EDIT_SENSOR_DETAIL",
          payload: updatedSensor,
          message: message,
        });
      } catch (error) {
        console.log("Failed to edit sensor:", error);
      }
      get_all_sensors();
    },
    [get_all_sensors],
  );

  const by_search_terms_filter = useCallback((filterProcess) => {
    dispatch({
      type: "FILTER_BY_SEARCH_TERMS",
      payload: filterProcess,
    });
  }, []);

  const by_sensor_search_terms_filter = useCallback((filteredSensors) => {
    dispatch({
      type: "FILTER_BY_SENSOR_SEARCH_TERMS",
      payload: filteredSensors,
    });
  }, []);

  const delete_sensor_dialog_open = useCallback((sensor) => {
    dispatch({
      type: "DELETE_SENSOR_DIALOG_OPEN",
      payload: sensor,
    });
  }, []);

  const delete_sensor_dialog_close = useCallback(() => {
    dispatch({
      type: "DELETE_SENSOR_DIALOG_CLOSE",
    });
  }, []);

  const delete_selected_sensor = useCallback(
    async (sensorId) => {
      dispatch({ type: "DELETE_SENSOR_LOADING" });
      try {
        const response = await axios.delete(
          `${endpoints.user.delete_sensor}/${sensorId}`,
        );
        const { data, message } = response.data;

        dispatch({
          type: "DELETE_SENSOR",
          payload: data,
          message: message,
        });
      } catch (err) {
        console.log("Failed to delete sensor!", err);
      }
      get_all_sensors();
    },
    [get_all_sensors],
  );

  const remove_sensor_step = useCallback(async (stepId) => {
    dispatch({ type: "REMOVE_STEP_LOADING", payload: stepId });
    try {
      const response = await axios.delete(
        `${endpoints.user.delete_step}/${stepId}`,
      );
      const { data, message } = response.data;

      dispatch({
        type: "REMOVE_ONE_STEP",
        payload: data,
        message: message,
      });
    } catch (err) {
      console.log("Failed to remove step!", err);
    }
  }, []);

  const stop_current_step = useCallback(async (currentProcessData) => {
    dispatch({
      type: "STOP_CURRENT_STEP_LOADING",
      payload: currentProcessData.processId,
    });
    const now = new Date();
    const startTime = now.toISOString();

    const stepData = {
      stepId: currentProcessData.stepId,
      end_time: startTime,
      delay: currentProcessData.delay,
      curing_time: currentProcessData.curingTime,
    };

    try {
      const response = await axios.put(
        endpoints.user.stop_current_step,
        stepData,
      );
      const { data, message } = response.data;

      dispatch({
        type: "STOP_CURRENT_PROCESS",
        payload: data,
        message: message,
      });
    } catch (error) {
      console.log("Failed to stop process", error);
    }
  }, []);

  const start_next_step = useCallback(async (stepValues) => {
    dispatch({
      type: "START_NEXT_STEP_LOADING",
      payload: stepValues.processId,
    });
    const now = new Date();

    const startTime = now.toISOString();

    const stepData = {
      processId: stepValues.processId,
      ovenName: stepValues.ovenNumber,
      temperature: stepValues.temperature,
      startTime: startTime,
    };
    try {
      const response = await axios.put(
        endpoints.user.start_next_step,
        stepData,
      );
      const { newStep, message } = response.data;
      dispatch({
        type: "START_NEXT_STEP",
        payload: newStep,
        message: message,
      });
    } catch (error) {
      console.log("Failed to start next step", error);
    }
  }, []);

  const open_next_step_dialog = useCallback((nextStepData) => {
    dispatch({
      type: "OPEN_NEXT_STEP_DIALOG",
      payload: nextStepData,
    });
  }, []);

  const close_next_step_dialog = useCallback(() => {
    dispatch({
      type: "CLOSE_NEXT_STEP_DIALOG",
    });
  }, []);

  const memoizedValue = useMemo(
    () => ({
      get_all_process,
      get_all_ovens,
      add_new_oven_dialog_open,
      add_new_oven_dialog_close,
      add_new_oven,
      get_all_sensors,
      add_new_sensor_dialog_open,
      add_new_sensor_dialog_close,
      add_new_sensor,
      add_new_process_dialog_open,
      add_new_process_dialog_close,
      save_new_process,
      end_process,
      open_view_process,
      close_view_process,
      update_oven_temperature_dialog_open,
      update_oven_temperature_dialog_close,
      update_temperature,
      view_sensor_dialog_open,
      view_sensor_dialog_close,
      edit_sensor_detail,
      by_search_terms_filter,
      set_filter_parameters,
      stop_current_step,
      start_next_step,
      remove_sensor_step,
      close_message,
      open_next_step_dialog,
      close_next_step_dialog,
      by_sensor_search_terms_filter,
      delete_sensor_dialog_open,
      delete_sensor_dialog_close,
      delete_selected_sensor,
      get_pending_process,
      sensor_in_progress,

      all_process: state.all_process,
      all_ovens: state.all_ovens,
      add_new_oven_open_state: state.add_new_oven_open_state,
      all_sensors: state.all_sensors,
      add_new_sensor_open_state: state.add_new_sensor_open_state,
      add_new_process_open_state: state.add_new_process_open_state,
      update_temperature_open_state: state.update_temperature_open_state,
      open_view_process_state: state.open_view_process_state,
      step_series: state.step_series,
      update_oven_temperature_open_state:
        state.update_oven_temperature_open_state,
      selected_oven: state.selected_oven,
      process_steps: state.process_steps,
      view_sensor_open_state: state.view_sensor_open_state,
      selected_sensor: state.selected_sensor,
      add_new_sensor_loading_state: state.add_new_sensor_loading_state,
      add_new_process_loading_state: state.add_new_process_loading_state,
      stop_current_step_loading_state: state.stop_current_step_loading_state,
      start_next_step_loading_id: state.start_next_step_loading_id,
      end_process_loading_id: state.end_process_loading_id,
      open_message_status: state.open_message_status,
      message_data: state.message_data,
      nextStepData: state.nextStepData,
      next_step_dialog_open_state: state.next_step_dialog_open_state,
      selected_sensor_for_delete: state.selected_sensor_for_delete,
      delete_sensor_dialog_open_state: state.delete_sensor_dialog_open_state,
      delete_sensor_loading_state: state.delete_sensor_loading_state,
      busy_sensors: state.busy_sensors,
      remove_step_loading_id: state.remove_step_loading_id,
      edit_sensor_detail_loading: state.edit_sensor_detail_loading,
      add_new_oven_loading: state.add_new_oven_loading,
      update_temperature_loading: state.update_temperature_loading,
    }),
    [
      get_all_process,
      get_all_ovens,
      add_new_oven_dialog_open,
      add_new_oven_dialog_close,
      add_new_oven,
      get_all_sensors,
      add_new_sensor_dialog_open,
      add_new_sensor_dialog_close,
      add_new_sensor,
      add_new_process_dialog_open,
      add_new_process_dialog_close,
      save_new_process,
      end_process,
      open_view_process,
      close_view_process,
      update_oven_temperature_dialog_open,
      update_oven_temperature_dialog_close,
      update_temperature,
      view_sensor_dialog_open,
      view_sensor_dialog_close,
      edit_sensor_detail,
      by_search_terms_filter,
      set_filter_parameters,
      stop_current_step,
      start_next_step,
      remove_sensor_step,
      close_message,
      open_next_step_dialog,
      close_next_step_dialog,
      by_sensor_search_terms_filter,
      delete_sensor_dialog_open,
      delete_sensor_dialog_close,
      delete_selected_sensor,
      get_pending_process,
      sensor_in_progress,

      state.all_process,
      state.all_ovens,
      state.add_new_oven_open_state,
      state.all_sensors,
      state.add_new_sensor_open_state,
      state.add_new_process_open_state,
      state.update_temperature_open_state,
      state.open_view_process_state,
      state.step_series,
      state.update_oven_temperature_open_state,
      state.selected_oven,
      state.process_steps,
      state.view_sensor_open_state,
      state.selected_sensor,
      state.add_new_sensor_loading_state,
      state.add_new_process_loading_state,
      state.stop_current_step_loading_state,
      state.start_next_step_loading_id,
      state.end_process_loading_id,
      state.open_message_status,
      state.message_data,
      state.nextStepData,
      state.next_step_dialog_open_state,
      state.delete_sensor_dialog_open_state,
      state.selected_sensor_for_delete,
      state.delete_sensor_loading_state,
      state.busy_sensors,
      state.remove_step_loading_id,
      state.edit_sensor_detail_loading,
      state.add_new_oven_loading,
      state.update_temperature_loading,
    ],
  );

  return (
    <MainContext.Provider value={memoizedValue}>
      {children}
    </MainContext.Provider>
  );
}

MainContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
