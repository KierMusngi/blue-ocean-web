import { Box, Center, Container, Flex } from "@chakra-ui/react";
import { SampleCard } from "./sampleCard";
import coverAll from '../../assets/images/cover-alls.png';
import cookPolo from '../../assets/images/cook-polo.png';
import officersUniformBrown from '../../assets/images/officers-uniform-brown.png'
import workPants from '../../assets/images/work-pants.png'

export const Info = () => {
    return (
        <Container maxW='100%' padding='40px' bg='#EEEEEE'>
            <Center>
                <Flex>
                    <Box margin='5px'>
                        <SampleCard imageSrc={coverAll.src}/>
                    </Box>
                    <Box margin='5px'>
                        <SampleCard imageSrc={cookPolo.src}/>
                    </Box>
                    <Box margin='5px'>
                        <SampleCard imageSrc={officersUniformBrown.src}/>
                    </Box>
                    <Box margin='5px'>
                        <SampleCard imageSrc={workPants.src}/>
                    </Box>
                </Flex>
            </Center>
        </Container>
    )
};
