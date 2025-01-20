// import './App.css'
// import BugBusterFive from './Pages/BugBusterFive'
// import Navbar from './Components/Navbar'
// import Footer from './Components/Footer'
// import BubbleFooter from './Components/BubbleFooter'
// import SpidermanAnimation from './Components/SpiderManAnimation'


// function App() {
 

//   return (
//     <>
//     <div>
//     <Navbar/>
//     <BugBusterFive/>
//     <Footer/>
   
    
    
//     </div>
   
//     </>
//   )
// }

// export default App


import './App.css';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import Loading from './Components/Loading'; // Import Loading component
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useState, useEffect } from 'react';
import BugBusterFive from './Pages/BugBusterFive'; // Your page components
import TimelineBB from './Components/BugBuster25/TimelineBB';
import DisplayPrize from './Components/PrizeDisplay'
import BugBusterFaq from './Components/BugBuster25/BugBusterFaq';
import BbInfo from './Components/BugBuster25/BbInfo';

function App() {
  const [isLoading, setIsLoading] = useState(true); // State to manage loading

  useEffect(() => {
    // Simulate a delay for the loading screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Adjust time as needed (2 seconds here)

    return () => clearTimeout(timer); // Cleanup timer on component unmount
  }, []);

  if (isLoading) {
    // Render the Loading component if still loading
    return <Loading />;
  }

  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<BugBusterFive />} />
          <Route path="/about" element={<BbInfo />} />
          <Route path="/timeline" element={<TimelineBB />} />
          <Route path="/prize" element={<DisplayPrize />} />
          <Route path="/faq" element={<BugBusterFaq/>} />
          {/* Add more routes as needed */}
        </Routes>
        <Footer />
        
      </div>
    </Router>
  );
}

export default App;

