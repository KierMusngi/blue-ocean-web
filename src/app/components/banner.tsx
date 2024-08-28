import { Image, Box } from "@chakra-ui/react";
import bg from '../../assets/images/ocean.png'
import logo from '../../assets/images/blue-ocean-logo.png'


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
                src={bg.src}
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
                    src={logo.src} // Replace with your logo source
                    alt="Logo"
                    objectFit="contain"
                    width="1000px" // Adjust the size of the logo as needed
                    height="auto"
                />
            </Box>
        </Box>
    )
};
