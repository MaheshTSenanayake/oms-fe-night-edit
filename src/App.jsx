import { Route, Routes, useLocation } from "react-router-dom";

import Process from "./Pages/Process";
import UserPage from "./Pages/UserPage";
import LoginPage from "./Pages/LoginPage";
import AddNewOven from "./Pages/AddNewOven";
import AddNewSensor from "./Pages/AddNewSensor";
import MainNavigation from "./Components/Layouts/MainNavigation";
import SingleProcess from "./Pages/SingleProcess"
import AuthGuard from "./auth/guard/auth-guard";

import { AuthProvider } from "./auth/auth-provider";
import { MainContextProvider } from "./context/main-context-provider";

import "./App.css";

function App() {
  const location = useLocation();

  return (
    <AuthProvider>
      {location.pathname !== "/" && <MainNavigation />}
      <Routes>
        <Route exact path="/" element={<LoginPage />}></Route>
        <Route
          path="/process"
          element={
            <MainContextProvider>
              <AuthGuard>
                <Process />
              </AuthGuard>
            </MainContextProvider>
          }
        ></Route>
        <Route
          path="/addnewoven"
          element={
            <MainContextProvider>
              <AuthGuard>
                <AddNewOven />
              </AuthGuard>
            </MainContextProvider>
          }
        ></Route>
        <Route
          path="/addnewsensor"
          element={
            <MainContextProvider>
              <AuthGuard>
                <AddNewSensor />
              </AuthGuard>
            </MainContextProvider>
          }
        ></Route>
        <Route
          path="/user"
          element={
            <MainContextProvider>
              <AuthGuard>
                <UserPage />
              </AuthGuard>
            </MainContextProvider>
          }
        ></Route>
        <Route
          path="/singleProcess"
          element={
            <MainContextProvider>
              <AuthGuard>
                <SingleProcess />
              </AuthGuard>
            </MainContextProvider>
          }
        ></Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
