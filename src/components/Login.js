import React, { useRef, useState } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const dispatch = useDispatch();

  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
    setErrorMessage(null);
  };

  const handleButtonClick = () => {
    const message = checkValidData(
      email.current.value,
      password.current.value,
      isSignInForm ? undefined : name.current.value
    );
    setErrorMessage(message);
    if (message) return;

    if (!isSignInForm) {
      // sign Up logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then(() => {
          updateProfile(auth.currentUser, {
            displayName: name.current.value,
          })
            .then(() => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    } else {
      // sign In logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950/70 via-ink to-ink">
      <Header />
      <main className="flex min-h-screen items-center justify-center px-4 py-24">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleButtonClick();
          }}
          className="flex w-full max-w-md flex-col gap-4 rounded-2xl border border-white/10 bg-black/70 p-8 shadow-2xl backdrop-blur"
        >
          <h1 className="text-2xl font-bold">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>
          {!isSignInForm && (
            <input ref={name} type="text" aria-label="Full name" autoComplete="name" placeholder="Full Name" className="field" />
          )}
          <input ref={email} type="email" aria-label="Email address" autoComplete="email" placeholder="Email Address" className="field" />
          <input
            ref={password}
            type="password"
            aria-label="Password"
            autoComplete={isSignInForm ? "current-password" : "new-password"}
            placeholder="Password"
            className="field"
          />
          {errorMessage && (
            <p role="alert" className="text-sm text-red-400">
              {errorMessage}
            </p>
          )}
          <button type="submit" className="btn-primary h-12">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>
          <button type="button" className="text-sm text-gray-300 hover:text-white" onClick={toggleSignInForm}>
            {isSignInForm
              ? "New to Reactflix? Sign Up Now."
              : "Already Registered? Sign In Now."}
          </button>
          <p className="text-center text-xs text-gray-500">
            Portfolio demo, not affiliated with Netflix. Don't use a real password.
          </p>
        </form>
      </main>
    </div>
  );
};

export default Login;
