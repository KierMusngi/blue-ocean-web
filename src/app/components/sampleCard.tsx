import { Button, ButtonGroup, Card, CardBody, CardFooter, Divider, Heading, Stack, Image, Text } from "@chakra-ui/react";

type SampleCardProps = {
  imageSrc: string
};

export const SampleCard = ({ imageSrc }: SampleCardProps) => {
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
                  <Text color='blue.600' fontSize='2xl'>
                    PHP 0.00
                  </Text>
                </Stack>
              </CardBody>
              <Divider />
              <CardFooter>
                <ButtonGroup spacing='2'>
                  <Button variant='solid' colorScheme='blue'>
                    Inquire
                  </Button>
                </ButtonGroup>
              </CardFooter>
            </Card>
    )
};
