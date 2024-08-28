import { Container, Image, Flex, Box, Center } from "@chakra-ui/react";
import blueOceanlogo from '../../assets/images/blue-ocean-logo.png';

export const Navbar = () => {
    return (
        <Container maxW='100%' height='100%' padding='15px' position='relative'>
            <Center>
                <Flex>
                    <Box>
                        <Image src={blueOceanlogo.src} w='300px'/>
                    </Box>
                </Flex>
            </Center>
        </Container>
    )
};
