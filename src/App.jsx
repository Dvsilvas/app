import React, { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import IntroAnimation from "./components/IntroAnimation";
import Routes from "./Routes";

function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <AuthProvider>
      {!introComplete && (
        <IntroAnimation onComplete={() => setIntroComplete(true)} />
      )}
      <div className={introComplete ? 'opacity-100' : 'opacity-0'} style={{ transition: 'opacity 0.5s ease-in' }}>
        <Routes />
      </div>
    </AuthProvider>
  );
}

export default App;
