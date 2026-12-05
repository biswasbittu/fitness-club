
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar/Navbar';

const Mainlayouts = () => {
    return (
        <div>
            
            <Navbar/>
            <Outlet/>
            {/* footer */}
        </div>
    );
};

export default Mainlayouts;