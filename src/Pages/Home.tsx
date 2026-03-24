import Background from "../components/BackGround";
import Content from "../components/Content";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Posts from "../components/Posts";
import ServerContent from "../components/ServerContent";
import Slider from "../components/Slider";

export default function Home() {
    return (
        <>
        <Navbar/>
        <Background/>
        <Slider />
        <Posts />
        <Content />
        <ServerContent />
        <Footer />
        
        </>
    )
}