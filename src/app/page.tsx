import { Box, ChakraProvider, Container, Text, Center, Button, AbsoluteCenter } from "@chakra-ui/react";
import { Navbar } from "./components/navbar";
import { Banner } from "./components/banner";
import { Gallery } from "./components/gallery";
import { AboutUs } from "./components/aboutUs";
import { Clients } from "./components/clients";
import { Testimonials } from "./components/testimonials";
import { ContactUs } from "./components/contactUs";
import { Footer } from "./components/footer";

const Home = () => {
  return (
    <ChakraProvider>
      {/* <Navbar /> */}
      <Banner />
      <AboutUs />
      <Gallery />
      <Clients />
      <Testimonials />
      <ContactUs />
      <Footer />
    </ChakraProvider>
  );
};

export default Home;
