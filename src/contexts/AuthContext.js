"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If Firebase auth is not available, skip auth and set loading to false
    if (!auth) {
      console.log("Firebase auth not available, running in offline mode");
      setLoading(false);
      return;
    }

    // Set a maximum loading time to prevent infinite loading
    const loadingTimeout = setTimeout(() => {
      console.log("Auth loading timeout reached");
      setLoading(false);
    }, 10000); // 10 seconds timeout

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          // Set basic user data immediately to prevent blocking
          const basicUserData = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
          };

          setUser(basicUserData);
          setLoading(false);
          clearTimeout(loadingTimeout);

          // Try to get additional user data from Firestore in the background
          if (db) {
            try {
              const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error("Firestore timeout")), 2000)
              );

              const firestorePromise = getDoc(doc(db, "users", user.uid));
              const userDoc = await Promise.race([
                firestorePromise,
                timeoutPromise,
              ]);

              if (userDoc.exists()) {
                // Update user data with Firestore data
                setUser((prevUser) => ({
                  ...prevUser,
                  ...userDoc.data(),
                }));
              }
            } catch (error) {
              console.log(
                "Could not fetch additional user data from Firestore:",
                error.message
              );
              // User data is already set with basic info, so this is not critical
            }
          }
        } else {
          setUser(null);
          setLoading(false);
          clearTimeout(loadingTimeout);
        }
      } catch (error) {
        console.error("Auth state change error:", error);
        setUser(null);
        setLoading(false);
        clearTimeout(loadingTimeout);
      }
    });

    return () => {
      clearTimeout(loadingTimeout);
      unsubscribe();
    };
  }, []);

  const signUp = async (email, password, displayName) => {
    if (!auth) {
      return { user: null, error: "Authentication service not available" };
    }

    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update profile with display name
      await updateProfile(user, { displayName });

      // Try to create user document in Firestore with shorter timeout
      if (db) {
        try {
          const createDocPromise = setDoc(doc(db, "users", user.uid), {
            email: user.email,
            displayName: displayName,
            createdAt: new Date().toISOString(),
            isInfluencer: false,
            followers: 0,
            investments: [],
          });

          // Use a shorter timeout for document creation
          const timeoutPromise = new Promise((_, reject) =>
            setTimeout(
              () => reject(new Error("Firestore create timeout")),
              2000
            )
          );

          await Promise.race([createDocPromise, timeoutPromise]);
        } catch (firestoreError) {
          console.log(
            "Could not create user document in Firestore:",
            firestoreError.message
          );
          // Don't fail the signup if Firestore is unavailable
        }
      }

      // Small delay to ensure auth state change is processed
      await new Promise((resolve) => setTimeout(resolve, 100));

      return { user, error: null };
    } catch (error) {
      return { user: null, error: error.message };
    }
  };

  const signIn = async (email, password) => {
    if (!auth) {
      return { user: null, error: "Authentication service not available" };
    }

    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      return { user, error: null };
    } catch (error) {
      return { user: null, error: error.message };
    }
  };

  const signOut = async () => {
    if (!auth) {
      return { error: "Authentication service not available" };
    }

    try {
      await firebaseSignOut(auth);
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
