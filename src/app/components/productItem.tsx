import { Card, CardBody, Divider, Heading, Stack, Image, Text } from "@chakra-ui/react";

type SampleCardProps = {
  id: number,
  name: string,
  description: string,
  src: string
};

export const ProductItem = ({ name, description, src }: SampleCardProps) => {
    return (
        <Card maxW='sm'>
              <CardBody>
                <Image
                  src={src}
                  alt='Green double couch with wooden legs'
                  borderRadius='lg' />
                <Stack mt='6' spacing='3'>
                  <Heading size='md'>{name}</Heading>
                  <Text>{description}</Text>
                </Stack>
              </CardBody>
              <Divider />
            </Card>
    )
};
