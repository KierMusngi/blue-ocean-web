import { Image, Box } from "@chakra-ui/react";

export const Banner = () => {
    return (
        <Box
            width="100%"
            height="800px"
            display="flex"
            justifyContent="center"
            alignItems="center"
            overflow="hidden"
            backgroundColor="gray.100"
        >
            <Image
                src="https://bernardmarr.com/img/What%20Is%20Blue%20Ocean%20Strategy%20And%20How%20Can%20You%20Create%20One.png"
                alt="Blue Ocean Strategy"
                objectFit="cover"
                width="100%"
                height="100%"
            />
        </Box>
    )
};
