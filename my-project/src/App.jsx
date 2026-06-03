import { useState } from "react";
import Navbar      from "./components/Navbar";
import Hero        from "./components/Hero";
import About       from "./components/About";
import Members     from "./components/Members";
import Events      from "./components/Events";
import JoinSection from "./components/JoinSection";
import JoinModal   from "./components/JoinModal";
import Footer      from "./components/Footer";

const App = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Navbar onJoinClick={() => setModalOpen(true)} />
      <Hero   onJoinClick={() => setModalOpen(true)} />
      <About />
      <Members />
      <Events />
      <JoinSection onJoinClick={() => setModalOpen(true)} />
      <Footer      onJoinClick={() => setModalOpen(true)} />
      <JoinModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default App;
