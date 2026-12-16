
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Toaster } from 'react-hot-toast';

const Mainlayouts = () => {
    return (
        <div>
            
            <Navbar/>
            <Outlet/>
            <Footer/>
              {/* Dark style so toasts match our theme */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#15151b", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" },
        }}
      />
        </div>
    );
};

export default Mainlayouts;