import { AbsoluteCenter, Box, Image, Center, Container, Flex, Text, Link, Spacer, SimpleGrid } from "@chakra-ui/react";
import blueOceanlogo from '../../assets/images/blue-ocean-logo.png';
import { AiFillFacebook } from "react-icons/ai";

export const Footer = () => {
    return (
        <>
            <Container maxW='100%'>
                <Flex>
                <Box position='relative' width='100%' height='500px'>
                    <AbsoluteCenter>
                        <Center>
                            <Image
                                src={blueOceanlogo.src}
                                w='300px'
                            />
                        </Center>
                        <Center mt={5}>
                            <SimpleGrid row={3}>
                                <Text>Paris Building Zone 1,</Text>
                                <Text>Brgy. Bulihan Silang Cavite City,</Text>
                                <Text>Philippines 4118</Text>
                            </SimpleGrid>
                        </Center>
                    </AbsoluteCenter>
                </Box>
                <Box position='relative' width='100%'>
                        <Center mt='150px' width='1000px'>
                            <Container>
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3866.621685543445!2d120.99318127677522!3d14.275271484955551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd7df7d1647689%3A0x3f4e01ee20de4da6!2sBLUE%20OCEAN%20GARMENTS%20%26%20SAFETY%20SUPPLY%20INC.!5e0!3m2!1sen!2sph!4v1724856532249!5m2!1sen!2sph"
                                width="700"
                                height="300"
                                loading="lazy"
                            />
                            </Container>
                        </Center>
                </Box>
                </Flex>
            </Container>
            <Container maxW='100%' pb={20}>
                <Center>
                <AiFillFacebook size={30} color="#1877F2" />
                            <Box ml={2}> {/* Add a margin-left to create space */}
                            <Link href='https://www.facebook.com/profile.php?id=100057314475129' isExternal>
                                facebook/blueoceangarments
                            </Link>
                            </Box>
                </Center>
            </Container>
            <Container maxW='100%' bg='#EEEEEE' pt={2} pb={2}>
                <Center>
                    <Text fontSize='sm'>Blue Ocean Garments © {new Date().getFullYear()}</Text>
                </Center>
            </Container>
        </>
    )
};
