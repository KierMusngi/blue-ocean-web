import { ChakraProvider } from "@chakra-ui/react";
import { Button } from "@chakra-ui/react";
import { ReactNode } from "react";
import HomePage from "./pages/home";

interface HomeProps{
  children: ReactNode
};

const Home:React.FC<HomeProps> = ({ children }) => {
  return (
    <ChakraProvider>
      <h1>Hello World!</h1>
      <Button>Hello</Button>
      {children}
      <HomePage />
    </ChakraProvider>
  );
}

export default Home;