import { AbsoluteCenter, Box, Button, Center, Container, Text } from "@chakra-ui/react";

export const Clients = () => {
    return (
        <Container maxW='100%'>
            <Box position='relative' width='100%' height='500px'>
                <AbsoluteCenter>
                    <Center>
                        <Text fontSize='4xl'>We are commited to your safety.</Text>
                    </Center>
                </AbsoluteCenter>
            </Box>
        </Container>
    )
};
