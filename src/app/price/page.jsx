import React from "react";
import Header from "../components/pages/home/header";
import Text from "../components/pages/price/text";
import Button from "../components/pages/price/button";
import Cardp from "../components/pages/home/cardp";
import Quest from "../components/pages/home/quest";
import Footer from "../components/pages/home/footer";

export default function Cpage() {
  return (
    <div>
      <Header />
      <Text />
      <Button />
      <Cardp />
      <Quest />
      <Footer />
    </div>
  );
}
