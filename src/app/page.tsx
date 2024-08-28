import { ChakraProvider } from "@chakra-ui/react";
import { Navbar } from "./components/navbar";
import { Banner } from "./components/banner";
import { Gallery } from "./components/gallery";
import { AboutUs } from "./components/aboutUs";
import { Virtue } from "./components/virtue";
import { ContactUs } from "./components/contactUs";
import { Footer } from "./components/footer";

const Home = () => {
  return (
    <ChakraProvider>
      <Navbar />
      <Banner />
      <AboutUs />
      <Gallery />
      <Virtue />
      <ContactUs />
      <Footer />
    </ChakraProvider>
  );
};

export default Home;
