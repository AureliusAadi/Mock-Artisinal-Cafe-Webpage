import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Signature from "./components/Signature";
import MenuSection from "./components/MenuSection";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Visit from "./components/Visit";
import Footer, { MobileActionBar } from "./components/Footer";
export default function App() { return <><Navbar/><main className="page"><Hero/><Signature/><MenuSection/><Story/><Gallery/><Reviews/><Visit/></main><Footer/><MobileActionBar/></>; }
