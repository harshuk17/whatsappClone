import { useContext, createContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db, storage } from "../firebase";
import { doc, getDoc, updateDoc, onSnapshot, setDoc } from "firebase/firestore"; // ✅ added setDoc import
import { getAuth, signOut, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

function AuthWrapper({ children }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState("dark");

  // ✅ handle login / auto-login
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);

      if (currentUser) {
        const userRef = doc(db, "users", currentUser.uid); // ✅ always 3 segments

        // Replace getDoc with onSnapshot for real-time updates
        const unsubscribeFirestore = onSnapshot(userRef, async (snap) => {
          try {
            await setLastSeen(currentUser);

            if (snap.exists()) {
              setUserData({
                id: currentUser.uid,
                profile_pic: currentUser.photoURL,
                email: currentUser.email,
                name: currentUser.displayName,
                ...snap.data(),
              });
            } else {
              // ✅ make sure setDoc exists
              await setDoc(userRef, {
                name: currentUser.displayName,
                stats: "",
                profile_pic: currentUser.photoURL,
                lastSeen: new Date().toISOString(),
              });
            }
          } catch (error) {
            console.error("Error handling user data:", error);
          } finally {
            setLoading(false);
          }
        });

        return unsubscribeFirestore;
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return unsubscribeAuth;
  }, []);

  // ✅ Fix setLastSeen (needs uid always)
 
const setLastSeen = async (user) => {
  const date = new Date();
  const timeStamp = date.toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
    day: "2-digit",
    month: "short",
  });

  await setDoc(doc(db, "users", user.uid), {
    lastSeen: timeStamp,
  }, { merge: true }); // ✅ creates doc if missing
};

  // ✅ update profile pic
  const updatePhoto = async (img) => {
    if (!userData?.id) return;

    const storageRef = ref(storage, `profile/${userData.id}`);
    const uploadTask = uploadBytesResumable(storageRef, img);

    uploadTask.on(
      "state_changed",
      () => {
        setIsUploading(true);
        setError(null);
      },
      () => {
        setError("Unable to Upload!");
        setIsUploading(false);
        alert("Unable to Upload!");
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then(async (downloadURL) => {
          await updateDoc(doc(db, "users", userData.id), {
            profile_pic: downloadURL,
          });

          setUserData({
            ...userData,
            profile_pic: downloadURL,
          });
          setIsUploading(false);
          setError(null);
        });
      }
    );
  };

  // ✅ logout
  const logout = async () => {
    const auth = getAuth();

    try {
      await setPersistence(auth, browserLocalPersistence);

      if (userData?.id) {
        const userRef = doc(db, "users", userData.id);
        await updateDoc(userRef, {
          lastSeen: new Date().toISOString(), // ✅ keep naming consistent
        });
      }

      await signOut(auth);

      setUserData(null);
      localStorage.clear();
      sessionStorage.clear();

      window.location.href = "/login";
      // console.log("User signed out successfully");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // ✅ update name
  const updateName = async (newName) => {
    try {
      if (!userData?.id) throw new Error("No user ID available");

      const userRef = doc(db, "users", userData.id);
      await updateDoc(userRef, {
        name: newName,
        displayName: newName,
      });

      return true;
    } catch (error) {
      console.error("Error updating name:", error);
      throw error;
    }
  };

  // ✅ update stats
  const updateStats = async (newStats) => {
    try {
      if (!userData?.id) throw new Error("No user ID available");

      await updateDoc(doc(db, "users", userData.id), {
        stats: newStats,
      });

      return true;
    } catch (error) {
      console.error("Error updating stats:", error);
      throw error;
    }
  };

  // ✅ theme persistence
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        userData,
        setUserData,
        loading,
        logout,
        updateName,
        updateStats,
        updatePhoto,
        isUploading,
        error,
        theme,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthWrapper;
