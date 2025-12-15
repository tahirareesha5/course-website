import React from "react";
import Header from "../components/pages/home/header";
import Head from "../components/pages/about/head";
import Taxt from "../components/pages/about/taxt";
import Card from "../components/pages/about/card";
import Taaxt from "../components/pages/about/taaxt";
import Caard from "../components/pages/about/caard";
import Join from "../components/pages/about/join";
import Footer from "../components/pages/home/footer";

export default function About() {
  return (
    <div>
      <Header />
      <Head />
       <Taxt />
       <Card />
       <Taaxt />
        <Caard />
       <Join />
      <Footer />
    </div>
  );
}
