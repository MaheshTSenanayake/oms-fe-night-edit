import { useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  IconButton,
  InputBase,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

import { useMainContext } from "../../context/hooks/use-main-context";
import { useAuthContext } from "../../auth/hooks/use-auth-context";

import Iconify from "../Iconify/iconify";

function FilterBox() {
  const {
    all_process,
    by_search_terms_filter,
    get_all_process,
    set_filter_parameters,
    add_new_process_dialog_open,
  } = useMainContext();

  const { user } = useAuthContext();

  const initialFilterTerms = {
    status: "Pending",
    startDate: "",
    endDate: "",
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTerms, setFilterTerms] = useState(initialFilterTerms);
  const [dateErrorMsg, setDateErrorMsg] = useState("");
  const status = ["All", "Pending", "Complete"];

  useEffect(() => {
    if (filterTerms.startDate === "" && filterTerms.endDate === "") {
      setDateErrorMsg("");
    } else if (filterTerms.startDate === "" && filterTerms.endDate !== "") {
      setDateErrorMsg("Select start date");
    } else if (filterTerms.startDate !== "" && filterTerms.endDate === "") {
      setDateErrorMsg("Select end date");
    } else if (filterTerms.startDate !== "" && filterTerms.endDate !== "") {
      setDateErrorMsg("");
    }
  }, [filterTerms]);

  const onSearch = (searchTerm) => {
    if (searchTerm === undefined) {
      return;
    }
    const filtered = all_process.filter((process) => {
      return process.workOrder.toLowerCase().includes(searchTerm.toLowerCase());
    });
    by_search_terms_filter(filtered);
  };

  const handleSearch = (event) => {
    const newSearchTerm = event.target.value;
    setSearchTerm(newSearchTerm);
    if (!newSearchTerm || newSearchTerm === "") {
      get_all_process();
      return;
    }
  };

  const handleStatusChange = (event, newValue) => {
    const newFilterParameter = { ...filterTerms, status: newValue || "" };
    setFilterTerms((preState) => ({
      ...preState,
      status: newValue || "",
    }));
    set_filter_parameters(newFilterParameter);
  };

  const handleStartDate = (newDate) => {
    if (newDate) {
      const newFilterParameter = {
        ...filterTerms,
        startDate: newDate.format("YYYY-MM-DD"),
      };
      set_filter_parameters(newFilterParameter);
      setFilterTerms((preState) => ({
        ...preState,
        startDate: newDate.format("YYYY-MM-DD"),
      }));
    } else {
      console.log("No date selected");
    }
  };

  const handleEndDate = (newDate) => {
    if (newDate) {
      const newFilterParameter = {
        ...filterTerms,
        endDate: newDate.format("YYYY-MM-DD"),
      };
      set_filter_parameters(newFilterParameter);
      setFilterTerms((preState) => ({
        ...preState,
        endDate: newDate.format("YYYY-MM-DD"),
      }));
    } else {
      console.log("No date selected");
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterTerms(initialFilterTerms);
    set_filter_parameters(initialFilterTerms);
    onSearch();
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        /* alignItems: "center", */
        gap: 2,
      }}
    >
      {user.role !== "viewer" && (
        <Button
          variant="contained"
          startIcon={<Iconify icon="material-symbols:add" />}
          onClick={add_new_process_dialog_open}
          sx={{
            backgroundColor: "#4880FF",
            /* boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.6)", */
            "&:hover": {
              backgroundColor: "#658eee",
              /*  boxShadow: "0px 6px 8px rgba(0, 0, 0, 0.7)", */
            },
            borderRadius: "10%",
            minWidth: 88,
            height: 55,
            marginTop: 1,
            boxShadow: 0,
          }}
        >
          Add
        </Button>
      )}
      <Paper
        component="form"
        sx={{
          p: "2px 4px",
          display: "flex",
          alignItems: "center",
          width: 400,
          height: 50,
          marginTop: 1,
          boxShadow: 0,
          backgroundColor: "#F5F6FA",
        }}
      >
        <InputBase
          sx={{ ml: 1, flex: 1 }}
          placeholder="Search work order"
          value={searchTerm}
          onChange={handleSearch}
        />
        <IconButton
          onClick={() => onSearch(searchTerm)}
          sx={{ p: "10px" }}
          aria-label="menu"
        >
          <Iconify width={40} icon="material-symbols:search" />
        </IconButton>
      </Paper>
      <Iconify
        sx={{ alignSelf: "center" }}
        icon="mingcute:filter-3-line"
        color="#000000"
        width={40}
      />
      <Typography color="#202224" sx={{ alignSelf: "center", marginTop: 1 }}>
        Filter By
      </Typography>
      <Autocomplete
        disablePortal
        disabled={user.role !== "admin"}
        options={status}
        sx={{
          width: 150,
          borderRadius: "10px",
          marginTop: 1,
        }}
        value={filterTerms?.status}
        onChange={handleStatusChange}
        renderInput={(params) => <TextField {...params} label="Status" />}
      />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DemoContainer components={["DatePicker"]}>
          <DatePicker
            onChange={handleStartDate}
            value={filterTerms.startDate ? dayjs(filterTerms.startDate) : null}
            label="Start Date"
            slotProps={{
              textField: {
                error: Boolean(dateErrorMsg),
                helperText: dateErrorMsg,
                sx: { width: "100%" },
              },
            }}
          />
        </DemoContainer>
      </LocalizationProvider>
      <Typography color="#202224" sx={{ alignSelf: "center", marginTop: 1 }}>
        To
      </Typography>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DemoContainer components={["DatePicker"]}>
          <DatePicker
            onChange={handleEndDate}
            value={filterTerms.endDate ? dayjs(filterTerms.endDate) : null}
            sx={{ width: 2 }}
            label="End Date"
            slotProps={{
              textField: {
                error: Boolean(dateErrorMsg),
                helperText: dateErrorMsg,
                sx: { width: "100%" },
              },
            }}
          />
        </DemoContainer>
      </LocalizationProvider>
      <Button
        variant="text"
        startIcon={<Iconify icon="codicon:debug-restart" />}
        onClick={clearFilters}
        color="error"
        sx={{
          height: 55,
          "&:hover": {
            backgroundColor: "#524f4f",
          },
          marginTop: 1,
          fontWeight: "bold",
        }}
      >
        Reset Filter
      </Button>
    </Box>
  );
}

export default FilterBox;
