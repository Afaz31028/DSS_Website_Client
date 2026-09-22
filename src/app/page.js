import AboutUs from "@/Components/AboutUs";
import Banner from "@/Components/Banner";
import Committee from "@/Components/Committee";
import Footer from "@/Components/Footer";
import GalleryPage from "@/Components/GalleryPage";
import Nabvar from "@/Components/Nabvar";

export default function Home() {
  return (
    <>
        <Nabvar></Nabvar>
        <Banner></Banner>
        <Committee></Committee>
        <GalleryPage></GalleryPage>
        <AboutUs></AboutUs>
        <Footer></Footer>
    </>
  );
}
