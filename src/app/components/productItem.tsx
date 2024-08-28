import { Card, CardBody, Divider, Heading, Stack, Image, Text } from "@chakra-ui/react";

type SampleCardProps = {
  imageSrc: string
};

export const ProductItem = ({ imageSrc }: SampleCardProps) => {
    return (
        <Card maxW='sm'>
              <CardBody>
                <Image
                  src={imageSrc}
                  alt='Green double couch with wooden legs'
                  borderRadius='lg' />
                <Stack mt='6' spacing='3'>
                  <Heading size='md'>Cover alls</Heading>
                  <Text>
                    Cover All Protective Gear: Durable, high-quality safety garments ensuring
                    maximum protection and comfort in hazardous work environments.
                  </Text>
                </Stack>
              </CardBody>
              <Divider />
            </Card>
    )
};
