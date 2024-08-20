import { Box, Center, Container, Flex } from "@chakra-ui/react";
import { SampleCard } from "./sampleCard";

export const Info = () => {
    return (
        <Container maxW='100%' paddingTop='20px'>
            <Center>
                <Flex>
                    <Box margin='5px'>
                        <SampleCard />
                    </Box>
                    <Box margin='5px'>
                        <SampleCard />
                    </Box>
                    <Box margin='5px'>
                        <SampleCard />
                    </Box>
                </Flex>
            </Center>
        </Container>
    )
};
