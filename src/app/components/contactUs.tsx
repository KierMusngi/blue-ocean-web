import { AbsoluteCenter, Box, Button, Center, Container, FormControl, FormLabel, Input, Text, Textarea, VStack } from "@chakra-ui/react";

export const ContactUs = () => {
    return (
        <Container maxW='100%' bg='#394867' color='white'>
            <Box position='relative' width='100%' height='500px'>
                <AbsoluteCenter>
                    <Text fontSize='4xl' mb='50px'>CONTACT US</Text>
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

                        <Button type="submit" colorScheme="teal" size="lg" width="full">
                          Submit
                        </Button>
                    </VStack>
                </AbsoluteCenter>
            </Box>
        </Container>
    )
};
