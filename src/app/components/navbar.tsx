import { Container, Image, Button, Flex, Box, Spacer, AbsoluteCenter } from "@chakra-ui/react";
import blueOceanlogo from '../../assets/images/blue-ocean-logo.png';

export const Navbar = () => {
    return (
        <Container maxW='100%' height='100%' padding='15px' position='relative'>
            <Flex>
                <Box>
                    <Image
                        src={blueOceanlogo.src}
                        w='300px'
                    />
                </Box>
                <Spacer />
                <Box
                    display="flex"
                    justifyContent="center" // Centers horizontally
                    alignItems="center" // Centers vertically
                >
                    <Button variant='ghost'>
                        About
                    </Button>
                    <Button variant='ghost'>
                        Services
                    </Button>
                    <Button variant='ghost'>
                        Pricing
                    </Button>
                    <Button variant='ghost'>
                        Contact
                    </Button>
                </Box>
            </Flex>
        </Container>
    )
};
