import { Box, Center, Container, Flex, SimpleGrid } from "@chakra-ui/react";
import { ProductItem } from "./productItem";
import { products } from "../utils/productList";

export const Gallery = () => {
    return (
        <Container maxW='100%' padding='40px' bg='#EEEEEE'>
            <Center>
                <Flex>
                    <SimpleGrid columns={4}>
                        {
                            products.map(product => (
                                <Box margin='5px'>
                                    <ProductItem
                                        id={product.id}
                                        name={product.name}
                                        description={product.description}
                                        src={product.src}
                                        colors={product.colors}
                                    />
                                </Box>
                            ))
                        }
                    </SimpleGrid>
                </Flex>
            </Center>
        </Container>
    )
};
