import React from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Signup from "./Signup";
import OpenAccount from "../OpenAccount";

function SignupPage() {
  return (
    <>
      <Navbar />
      <Signup />
      <OpenAccount />
      <Footer />
    </>
  );
}

export default SignupPage;
