import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { FaceOff } from "./components/FaceOff";
import { Comparator } from "./components/Comparator";
import { Octagon } from "./components/Octagon";
import { WeightScale } from "./components/WeightScale";
import { FinalCall, Footer, Nav } from "./components/Frame";
import "./styles.css";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="evitement" href="#contenu">
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu">
        <FaceOff />
        <Comparator />
        <Octagon />
        <WeightScale />
        <FinalCall />
      </main>
      <Footer />
    </MotionConfig>
  );
}

const racine = document.getElementById("root");
if (racine) {
  createRoot(racine).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
