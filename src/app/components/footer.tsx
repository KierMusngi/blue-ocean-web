import { AbsoluteCenter, Box, Center, Container, Flex, Text } from "@chakra-ui/react";

export const Footer = () => {
    return (
        <>
            <Container maxW='100%' bg='#9BA4B4' color='white'>
                <Flex>
                <Box position='relative' width='100%' height='500px'>
                    <AbsoluteCenter>
                        <Center>
                            <Text fontSize='2xl'>BLUE OCEAN GARMENTS</Text>
                        </Center>
                        <Center mt='10px'>
                            B 12 L34 Brgy. Bulihan Cavite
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
            <Container maxW='100%' bg='#00334E' color='white'>
                <Center>BLUE OCEAN GARMENTS © 2024</Center>
            </Container>
        </>
    )
};
