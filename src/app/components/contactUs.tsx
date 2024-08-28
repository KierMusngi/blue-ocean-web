import { AbsoluteCenter, Box, Button, Container, FormControl, FormLabel, Heading, Input, Textarea, VStack } from "@chakra-ui/react";
import bg from '../../assets/images/ocean-update.png';

export const ContactUs = () => {
    return (
        <Container maxW='100%' bg='#394867' color='white'
            backgroundImage={`url(${bg.src})`}
            backgroundPosition='center'
            backgroundSize='cover'
            backgroundRepeat='no-repeat'
        >
            <Box position='relative' width='100%' height='600px'>
                <AbsoluteCenter w={700}>
                    <Heading mb={10}>CONTACT US</Heading>
                    <VStack spacing={4}>
                        <FormControl id="name" isRequired>
                            <FormLabel>Name</FormLabel>
                            <Input placeholder="Your Name" />
                        </FormControl>

                        <FormControl id="email" isRequired>
                            <FormLabel>Email</FormLabel>
                            <Input type="email" placeholder="Your Email" />
                        </FormControl>

                        <FormControl id="message" isRequired>
                            <FormLabel>Message</FormLabel>
                            <Textarea placeholder="Your Message" />
                        </FormControl>

                        <Button type="submit" colorScheme="blue" size="lg" width="full">
                          Submit
                        </Button>
                    </VStack>
                </AbsoluteCenter>
            </Box>
        </Container>
    )
};
