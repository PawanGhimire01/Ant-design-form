import { useState } from "react";
import CreateForm from "./components/Form";
import Navbar from "./components/Navbar";
import { FloatButton } from "antd";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <FloatButton />
      <CreateForm></CreateForm>
    </>
  );
}

export default App;
