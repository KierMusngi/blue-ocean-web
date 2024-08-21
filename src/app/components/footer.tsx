import { AbsoluteCenter, Box, Image, Center, Container, Flex, Text } from "@chakra-ui/react";
import blueOceanlogo from '../../assets/images/blue-ocean-logo.png';

export const Footer = () => {
    return (
        <>
            <Container maxW='100%' bg='#9BA4B4'>
                <Flex>
                <Box position='relative' width='100%' height='500px'>
                    <AbsoluteCenter>
                        <Center>
                            <Image
                                src={blueOceanlogo.src}
                                w='300px'
                            />
                        </Center>
                        <br />
                        <Center mt='10px' width='300px'>
                            <Text>
                                Paris Building Zone 1,
                                Brgy. Bulihan Silang Cavite City,
                                Philippines 4118
                            </Text>
                        </Center>
                    </AbsoluteCenter>
                </Box>
                <Box position='relative' width='100%' height='500px'>
                    <AbsoluteCenter>
                        <Center>
                            <Text fontSize='2xl'>SOCIALS</Text>
                        </Center>
                        <Center mt='50px'>
                            MOL
                        </Center>
                    </AbsoluteCenter>
                </Box>
                </Flex>
            </Container>
            <Container maxW='100%'>
                <Center>Blue Ocean Garments © 2024</Center>
            </Container>
        </>
    )
};
