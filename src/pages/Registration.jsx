import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import toast, { Toaster } from 'react-hot-toast';


const Registration = () => {
  const auth = getAuth();
  const [username, setUsername] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const handleSignUp = () => {
    console.log(username);
    console.log(email);
    console.log(password);
    createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    toast.success("Account created successfully!");
    const user = userCredential.user;
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    toast.error("Error creating account!");
    toast.error(errorMessage);
  });




  };
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <TextField
          onChange={(e) => setUsername(e.target.value)}
          id="outlined-basic"
          label="Username"
          variant="outlined"
        />
        <TextField
          onChange={(e) => setEmail(e.target.value)}
          id="outlined-basic"
          label="Email"
          variant="outlined"
        />
        <TextField
          onChange={(e) => setPassword(e.target.value)}
          id="outlined-basic"
          label="Password"
          variant="outlined"
        />
        <Button onClick={handleSignUp} variant="contained">
          Sign Up
        </Button>
              <Toaster />

      </div>
    </div>
  );
};

export default Registration;
