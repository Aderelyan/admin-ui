import { useState } from "react";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

function App() {
  const [page, setPage] = useState("signin");

  return (
    <>
      {page === "signin" && (
        <SignIn onSwitch={() => setPage("signup")} />
      )}
      {page === "signup" && (
        <SignUp onSwitch={() => setPage("signin")} />
      )}
    </>
  );
}

export default App;