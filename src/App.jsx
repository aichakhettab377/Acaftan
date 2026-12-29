
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Header from "./Header";
// import Accueil from "./Accueil";
// import Collection from "./Collection";
// // import Favoris from "./Favoris";
// // import Panier from "./Panier";
// // import Contact from "./Contact";

// import "./App.css";

// function App() {
//   return (
//     <BrowserRouter>
//       <Header />

// <Routes>
//         <Route path="/" element={<Accueil />} />
//          <Route path="/collection" element={<Collection />} />
//         {/*<Route path="/favoris" element={<Favoris />} />
//         <Route path="/panier" element={<Panier />} />
//         <Route path="/contact" element={<Contact />} /> */}
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;
      



import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Accueil from "./Accueil";
import Collection from "./Collection";
import Panier from "./Panier";
import Commander from "./Commander";

// import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/collection/:type" element={<Collection />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/commander" element={<Commander />} />
        {/* 
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
