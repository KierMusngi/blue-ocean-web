import { AbsoluteCenter, Box, Button, Center, Container, Text } from "@chakra-ui/react";

export const Testimonials = () => {
    return (
        <Container maxW='100%' bg='#14274E' color='white'>
            <Box position='relative' width='100%' height='500px'>
                <AbsoluteCenter>
                    <Center>
                        <Text fontSize='4xl'>TESTIMONIALS</Text>
                    </Center>
                    <Center mt='50px'>
                        Protection is our commitment
                    </Center>
                </AbsoluteCenter>
            </Box>
        </Container>
    )
};
