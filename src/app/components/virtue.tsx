import { AbsoluteCenter, Box, Center, Container, Image, Heading } from "@chakra-ui/react";
import bg from '../../assets/images/safety.png';

export const Virtue = () => {
    return (
        <Container maxW='100%'>
            <Box position='relative' width='100%' height='800px'>
                <AbsoluteCenter>
                    <Center mb={10}>
                        <Heading>We are committed to your safety</Heading>
                    </Center>
                    <Center>
                        <Image
                            src={bg.src}
                            alt="Blue Ocean Strategy"
                            objectFit="contain"
                            width="650px"
                            height='auto'
                        />
                    </Center>
                </AbsoluteCenter>
            </Box>
        </Container>
    )
};
