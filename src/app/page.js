import Image from "next/image";
import Header from "./components/pages/home/header";
import Hometext from "./components/pages/home/hometext";
import Logos from "./components/pages/home/logos";
import Container from "./components/pages/home/container";
import Benefits from "./components/pages/home/benefits";
import BenCards from "./components/pages/home/bencards";
import Courses from "./components/pages/home/courses";
import Cardc from "./components/pages/home/cardc";
import Testimonals from "./components/pages/home/testimonals";
import Cardt from "./components/pages/home/cardt";
import Pricing from "./components/pages/home/pricing";
import Cardp from "./components/pages/home/cardp";
import  Quest from "./components/pages/home/quest";
import Footer from "./components/pages/home/footer";
export default function Home() {
  return (
    <div>
     <Header />
     <Hometext />
     <Logos />
     <Container />
     <Benefits />
     <BenCards />
     <Courses />
     <Cardc />
     <Testimonals />
     <Cardt />
     <Pricing />
     <Cardp />
     <Quest />
     <Footer />
    </div>
  );
}
