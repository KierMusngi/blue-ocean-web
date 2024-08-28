import { Box, Center, Container, Flex, SimpleGrid } from "@chakra-ui/react";
import { SampleCard } from "./sampleCard";

import apron from '../../assets/images/apron.png';
import chefsHat from '../../assets/images/chefs-hat.png';
import hardHat from '../../assets/images/hard-hat.png';
import knittedGloves from '../../assets/images/knitted-gloves.png';
import leatherGloves from '../../assets/images/leather-gloves.png';
import officersPants from '../../assets/images/officers-pants.png';
import safetyGoggles from '../../assets/images/safety-goggles.png';
import safetyShoesHigh from '../../assets/images/safety-shoes-high.png';
import safetyShoesLow from '../../assets/images/safety-shoes-low.png';
import safetyVest from '../../assets/images/safety-vest.png';
import shoulderBoard from '../../assets/images/shoulder-board.png';
import winterJacketParka from '../../assets/images/winter-jacket-parka.png';
import officersPantsBrown from '../../assets/images/officers-pants-brown.png';
import officersUniform from '../../assets/images/officers-uniform.png';
import coverAll from '../../assets/images/cover-alls.png';
import cookPolo from '../../assets/images/cook-polo.png';
import officersUniformBrown from '../../assets/images/officers-uniform-brown.png'
import workPants from '../../assets/images/work-pants.png'
import checkeredPants from '../../assets/images/checkered-pants.png'

export const Gallery = () => {
    return (
        <Container maxW='100%' padding='40px' bg='#EEEEEE'>
            <Center>
                <Flex>
                    <SimpleGrid columns={4}>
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
                        <Box margin='5px'>
                            <SampleCard imageSrc={checkeredPants.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={apron.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={chefsHat.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={hardHat.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={knittedGloves.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={leatherGloves.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={officersPants.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={officersUniform.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={officersPantsBrown.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={safetyGoggles.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={safetyShoesHigh.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={safetyShoesLow.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={safetyVest.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={shoulderBoard.src}/>
                        </Box>
                        <Box margin='5px'>
                            <SampleCard imageSrc={winterJacketParka.src}/>
                        </Box>
                    </SimpleGrid>
                </Flex>
            </Center>
        </Container>
    )
};
