import { Box, Center, Container, Flex, SimpleGrid } from "@chakra-ui/react";
import { ProductItem } from "./productItem";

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
                            <ProductItem imageSrc={coverAll.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={cookPolo.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={officersUniformBrown.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={workPants.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={checkeredPants.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={apron.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={chefsHat.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={hardHat.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={knittedGloves.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={leatherGloves.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={officersPants.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={officersUniform.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={officersPantsBrown.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={safetyGoggles.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={safetyShoesHigh.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={safetyShoesLow.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={safetyVest.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={shoulderBoard.src}/>
                        </Box>
                        <Box margin='5px'>
                            <ProductItem imageSrc={winterJacketParka.src}/>
                        </Box>
                    </SimpleGrid>
                </Flex>
            </Center>
        </Container>
    )
};
