// import First from './First.js';
// import Second from './Second.js';
// import Parent from './Parent.js';
// import SearchBar from "./molecules/SearchBar";
// import Heading from "./atoms/Heading";
// import Blueprint from "./templates/Blueprint";
// function App() {
//   return (
//     <>
//     <Blueprint />
//     <Heading />
//     <SearchBar />
//     <Parent/>
//     <Second/>
//     <First/>
//     </>
//   );
// }
// // const fruits = ["Apple", "Banana", "Orange"];
// // function App(){
// //   return(
// //     <div>
// //       {fruits.map((fruit) => (
// //         <p key={fruit}>{fruit}</p>
// //       ))}
// //     </div>
// //   );
// // }
// export default App;
// import Task4HomePage from "./pages/Task4HomePage";

// function App() {
//   return (
//     <Task4HomePage />
//   );
// }
// import MyCounter from "./Counter";
// import { Add, Subtract, Multiply, Divide } from "./Math";
// import {Routes, Route} from 'react-router-dom'
// import Navbar from "./Navbar";
// function App() {
//   return (
//     <>
//     <Navbar/>
//       <Routes>
//         <Route path="/counter" element={<MyCounter/>}/>
//         <Route path="/add" element={<Add/>}/>
//         <Route path="/subtract" element={<Subtract/>}/>
//         <Route path="/multiply" element={<Multiply/>}/>
//         <Route path="/divide" element={<Divide/>}/>
//       </Routes>
//     </>
//   )
// }
// export default App;
// import Counter from "./Counter";

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";

import "./HiddenTruths.css";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import HomeBeforeDark from "./books/HomeBeforeDark";
import UntilLoveSetsUsApart from "./books/UntilLoveSetsUsApart";
import TheSilentPatient from "./books/TheSilentPatient";
import TheHousemaid from "./books/TheHousemaid";
import Verity from "./books/Verity";
import AGoodGirlsGuideToMurder from "./books/AGoodGirlsGuideToMurder";

import RileySager from "./authors/RileySager";
import AdityaNighhot from "./authors/AdityaNighhot";
import AlexMichaelides from "./authors/AlexMichaelides";
import FreidaMcFadden from "./authors/FreidaMcFadden";
import ColleenHoover from "./authors/ColleenHoover";
import HollyJackson from "./authors/HollyJackson";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Books */}
        <Route path="/books" element={<Books />} />
        <Route path="/books/home-before-dark" element={<HomeBeforeDark />} />
        <Route path="/books/until-love-sets-us-apart" element={<UntilLoveSetsUsApart />} />
        <Route path="/books/the-silent-patient" element={<TheSilentPatient />} />
        <Route path="/books/the-housemaid" element={<TheHousemaid />} />
        <Route path="/books/verity" element={<Verity />} />
        <Route path="/books/a-good-girls-guide-to-murder" element={<AGoodGirlsGuideToMurder />} />

        {/* Authors */}
        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/riley-sager" element={<RileySager />} />
        <Route path="/authors/aditya-nighhot" element={<AdityaNighhot />} />
        <Route path="/authors/alex-michaelides" element={<AlexMichaelides />} />
        <Route path="/authors/freida-mcfadden" element={<FreidaMcFadden />} />
        <Route path="/authors/colleen-hoover" element={<ColleenHoover />} />
        <Route path="/authors/holly-jackson" element={<HollyJackson />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </div>
  );
}

export default App;