"use client";

import { db } from "../src/lib/firebase";
import { ref, set, onValue } from "firebase/database";
import { useEffect } from "react";

export default function TestRealtime() {
  
  useEffect(() => {
    const testRef = ref(db, "test");

    // write data
    set(testRef, {
      message: "Hello Firebase"
    });

    // listen to changes
    onValue(testRef, (snapshot) => {
      var result = (snapshot.child("message").val());
      return <div>{result}</div>;

    });
  }, []);

}