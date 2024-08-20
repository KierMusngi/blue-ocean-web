import { AbsoluteCenter, Box, Button, Center, Container, Text } from "@chakra-ui/react";

export const Clients = () => {
    return (
        <Container maxW='100%' bg='green' color='white'>
            <Box position='relative' width='100%' height='500px'>
                <AbsoluteCenter>
                    <Center>
                        <Text fontSize='4xl'>OUR CLIENTS</Text>
                    </Center>
                    <Center mt='50px'>
                        MOL
                    </Center>
                </AbsoluteCenter>
            </Box>
        </Container>
    )
};
