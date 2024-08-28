import { Container, Image, Flex, Box, Center, Link, Button, SimpleGrid, AbsoluteCenter } from "@chakra-ui/react";
import blueOceanlogo from '../../assets/images/blue-ocean-logo.png';

export const Navbar = () => {
    return (
        <Container maxW='100%' height='100%' position='relative'>
            <Box height='70px'>
            <Flex>
                <AbsoluteCenter>
                <Center>
                    <SimpleGrid columns={3} spacing={4}>
                    <Link>
                        <Button colorScheme="blue" color='grey' variant='ghost' width='200px'>
                            Home
                        </Button>
                    </Link>
                    <Link>
                        <Button colorScheme="blue" color='grey' variant='ghost' width='200px'>
                            About
                        </Button>
                    </Link>
                    <Link>
                        <Button colorScheme="blue" color='grey' variant='ghost' width='200px'>
                            Contact
                        </Button>
                    </Link>
                    </SimpleGrid>
                </Center>
                </AbsoluteCenter>
            </Flex>
            </Box>
        </Container>
    )
};
