import React from "react";
import Header from "../components/pages/home/header";
import Text from "../components/pages/cpage/text";
import Video from "../components/pages/cpage/video";
import Cards from "../components/pages/cpage/cards";
import Footer from "../components/pages/home/footer";

export default function Cpage() {
  return (
    <div>
      <Header />
      <Text />
      <Video />
      <Cards />
      <Footer />
    </div>
  );
}
