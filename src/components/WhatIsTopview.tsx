"use client";

import { motion } from "framer-motion";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Flex,
  Image,
  Badge,
  Link,
  Icon,
} from "@chakra-ui/react";
import { ArrowRight } from "lucide-react";

const features = [
  {
    title: "VIDEO AGENT",
    subtitle: "Replicate Viral Success Instantly",
    description:
      "Don't start from scratch. Choose any winning video, and our Agent analyzes its formula—hooks, script, and pacing—to recreate a high-converting ad tailored to your product.",
    buttonText: "Start Recreating",
    image: "/images/topview4.jpeg",
    highlight: "Recreate & Remix Viral Ads",
    link: "https://agent.topview.ai/",
  },
  {
    title: "AI AVATAR",
    subtitle: "Realistic, Consistent, Customizable",
    description:
      "Turn Any Photo to Avatar. Generate a face... And make them hold your product, show your app, and wear your clothes. Create an avatar interacting with your product using one image.",
    buttonText: "Avatar showcases any product",
    image: "/images/topview1.png",
    highlight: "Turn Any Photo to Avatar",
    link: "https://www.topview.ai/gen/product-avatar?utm_source=make_klingo1",
  },
  {
    title: "CHARACTER SWAP",
    subtitle: "Seamless Video Transformation",
    description:
      "Naturally replace anyone in the photo / video with your custom character.",
    buttonText: "Try Character Swap",
    image: "/images/topview3.png",
    highlight: "Replace anyone naturally",
    link: "https://www.topview.ai/gen/ai-creation?type=characterSwap&utm_source=make_klingo1",
  },
  {
    title: "PRODUCT ANYSHOOT",
    subtitle: "AI-Powered Video: Edit, Generate, Amaze",
    description:
      "AI generates product shooting, fit any product anywhere. Perfect for try-on or product showcase.",
    buttonText: "Try Product Anyshoot",
    image: "/images/topview2.png",
    highlight: "Fit any product anywhere",
    link: "https://www.topview.ai/gen/product-any-shoot?utm_source=topview_heygen",
  },

];

export default function WhatIsTopview() {
  return (
    <Box as="section" py="24" bg="black" color="white" overflow="hidden">
      <Container maxW="7xl" px={{ base: 4, sm: 6, lg: 8 }}>
        {/* Section Header */}
        <Box textAlign="center" mb="24">
          <Badge
            variant="subtle"
            colorScheme="gray"
            bg="whiteAlpha.100"
            color="gray.300"
            border="1px solid"
            borderColor="whiteAlpha.200"
            px="4"
            py="1.5"
            rounded="full"
            fontSize="sm"
            fontWeight="medium"
            mb="4"
          >
            What is Topview?
          </Badge>
          <Heading
            as="h2"
            size={{ base: "lg", md: "2xl", lg: "3xl" }}
            fontWeight="black"
            textTransform="uppercase"
            lineHeight="tight"
            letterSpacing="tight"
            mb="4"
          >
            GENERATE VIRAL MARKETING VIDEOS
            <br />
            <Text as="span" color="#4E40F3">
              ALL-IN-ONE STUDIO
            </Text>
          </Heading>
          <Text
            color="gray.400"
            fontSize={{ base: "lg", md: "xl" }}
            maxW="3xl"
            mx="auto"
            lineHeight="relaxed"
          >
            Transform your content with our powerful AI video generator. Create
            unlimited professional videos featuring customizable AI avatars,
            product showcases, and character swaps in minutes.
          </Text>
        </Box>

        {/* Features List */}
        <Box display="flex" flexDirection="column" gap="32">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Flex
                direction={{
                  base: "column",
                  lg: index % 2 === 1 ? "row-reverse" : "row",
                }}
                align="center"
                gap={{ base: 12, lg: 20 }}
                className="group"
              >
                {/* Image Section */}
                <Box w={{ base: "full", lg: "50%" }} position="relative">
                  <Box
                    position="absolute"
                    inset="-1"
                    bgGradient="linear(to-r, #4E40F3, #4E40F3)"
                    rounded="3xl"
                    opacity="0.2"
                    filter="blur(20px)"
                    transition="opacity 0.5s"
                    _groupHover={{ opacity: 0.4 }}
                  />
                  <Box
                    position="relative"
                    aspectRatio="4/3"
                    rounded="3xl"
                    overflow="hidden"
                    bg="#111"
                    border="1px solid"
                    borderColor="whiteAlpha.100"
                  >
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      w="full"
                      h="full"
                      objectFit="cover"
                      transition="transform 0.7s"
                      _groupHover={{ transform: "scale(1.05)" }}
                    />

                    {/* Floating Badge */}
                    <Box
                      position="absolute"
                      bottom="6"
                      left="6"
                      right="6"
                      p="4"
                      bg="blackAlpha.600"
                      backdropFilter="blur(10px)"
                      rounded="2xl"
                      border="1px solid"
                      borderColor="whiteAlpha.100"
                      transform="translateY(8px)"
                      opacity="0"
                      transition="all 0.5s"
                      _groupHover={{ transform: "translateY(0)", opacity: 1 }}
                    >
                      <Flex align="center" gap="3">
                        <Box
                          w="2"
                          h="2"
                          rounded="full"
                          bg="#4E40F3"
                          animation="pulse 2s infinite"
                        />
                        <Text fontSize="sm" fontWeight="medium" color="white">
                          {feature.highlight}
                        </Text>
                      </Flex>
                    </Box>
                  </Box>
                </Box>

                {/* Content Section */}
                <Box w={{ base: "full", lg: "50%" }}>
                  <Box mb="8">
                    <Heading
                      as="h3"
                      size={{ base: "lg", md: "xl", lg: "2xl" }}
                      fontWeight="black"
                      textTransform="uppercase"
                      letterSpacing="wide"
                      mb="4"
                    >
                      {feature.title}
                    </Heading>
                    <Text
                      color="#4E40F3"
                      fontSize="xl"
                      fontWeight="medium"
                      letterSpacing="wide"
                    >
                      {feature.subtitle}
                    </Text>
                  </Box>

                  <Text
                    color="gray.400"
                    fontSize="lg"
                    lineHeight="relaxed"
                    mb="8"
                  >
                    {feature.description}
                  </Text>

                  <Button
                    bg="#4E40F3"
                    _hover={{ bg: "#6961FF", transform: "scale(1.05)" }}
                    color="white"
                    fontWeight="bold"
                    py="7"
                    px="8"
                    rounded="full"
                    display="flex"
                    alignItems="center"
                    gap="3"
                    transition="all 0.2s"
                    onClick={() => window.open(feature.link, "_self")}
                  >
                    <Text>{feature.buttonText}</Text>
                    <Icon
                      as={ArrowRight}
                      w="5"
                      h="5"
                      transition="transform 0.2s"
                      _groupHover={{ transform: "translateX(4px)" }}
                    />
                  </Button>
                </Box>
              </Flex>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
