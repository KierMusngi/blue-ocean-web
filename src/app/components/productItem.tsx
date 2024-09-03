import { Card, CardBody, Divider, Heading, Stack, Image, Text, Box } from "@chakra-ui/react";

type ProductItemProps = {
  id: number,
  name: string,
  description: string,
  src: string,
  colors?: string[],
};

export const ProductItem = ({ name, description, src, colors }: ProductItemProps) => {
  return (
    <Card maxW='sm'>
      <CardBody>
        <Image
          src={src}
          borderRadius='lg' />
        <Stack mt='6' spacing='3'>
          <Heading size='md'>{name}</Heading>
          <Text>{description}</Text>
        </Stack>
      </CardBody>
      <Divider />
      {colors && (
        <Box p='4' display='flex' alignItems='center' gap='2'>
          <Text>Colors:</Text>
          {colors.map((color, index) => (
            <Box
              key={index}
              width='20px'
              height='20px'
              backgroundColor={color}
              border='2px solid gray'
              borderRadius='5px'
            />
          ))}
        </Box>
      )}
    </Card>
  )
};
