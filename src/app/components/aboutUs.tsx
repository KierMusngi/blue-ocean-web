import { AbsoluteCenter, Box, Button, Center, Container, Heading, Text } from "@chakra-ui/react";
import { LANGUAGE_ITEMS } from "../utils/languageItems";

export const AboutUs = () => {
    return (
        <Container maxW='100%'>
        <Box position='relative' width='100%' height='500px'>
          <AbsoluteCenter>
          <Center>
            <Heading>ABOUT US</Heading>
          </Center>
          <Center mt='50px'>
            {LANGUAGE_ITEMS.ABOUT_US}
          </Center>
          <Center mt='50px'>
            <Button colorScheme='blue'>Learn More</Button>
          </Center>
          </AbsoluteCenter>
        </Box>
      </Container>
    )
};
