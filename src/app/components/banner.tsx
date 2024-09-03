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
            position='relative'
        >
            <Image
                src='/images/ocean.png'
                alt="Blue Ocean Strategy"
                objectFit="cover"
                width="100%"
                height="100%"
            />

            {/* Logo overlay */}
            <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%)"
            >
                <Image
                    src='/images/blue-ocean-logo.png'
                    alt="Logo"
                    objectFit="contain"
                    width="1000px"
                    height="auto"
                />
            </Box>
        </Box>
    )
};
