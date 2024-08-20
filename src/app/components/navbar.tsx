import { Container, Text, Button, Flex, Box, Spacer } from "@chakra-ui/react";

export const Navbar = () => {
    return (
        <Container maxW='100%' height='100%' bg='blue.900' padding='15px' color='white'>
            <Flex>
                <Box>
                    <Text fontSize='2xl'>BLUE OCEAN GARMENTS</Text>
                </Box>
                <Spacer />
                <Box>
                    <Button variant='ghost' color='white'>
                        About
                    </Button>
                    <Button variant='ghost' color='white'>
                        Services
                    </Button>
                    <Button variant='ghost' color='white'>
                        Pricing
                    </Button>
                    <Button variant='ghost' color='white'>
                        Contact
                    </Button>
                </Box>
            </Flex>
        </Container>
    )
};
