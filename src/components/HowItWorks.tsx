"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  SimpleGrid,
  Heading,
  Text,
  Badge,
} from "@chakra-ui/react";

const steps = [
  {
    step: "Step 1 of 3",
    title: "ADD IMAGE OR TEXT",
    description:
      "Upload your reference image or write a detailed text prompt to begin your creation",
    image: "/images/step1.png",
    alt: "Add Image Interface",
  },
  {
    step: "Step 2 of 3",
    title: "WRITE THE PROMPT",
    description:
      "Specify dialogue, voice tone, music style, and sound effects. Use quotation marks for speech and trigger words for sounds.",
    image: "/images/step2.png",
    alt: "Write Scenario Interface",
  },
  {
    step: "Step 3 of 3",
    title: "GENERATE WITH WAN 2.6",
    description:
      "Produce studio-quality 1080p video with native audio-visual sync. Supports 24fps cinematic motion, multiple aspect ratios, and direct export in MP4/MOV/WebM formats.",
    image: "/images/step3.png",
    alt: "Generate Video Interface",
  },
];

export default function HowItWorks() {
  return (
    <Box
      as="section"
      id="how-it-works"
      py="24"
      bg="black"
      color="white"
      position="relative"
    >
      <Container maxW="7xl" px="6">
        <Box textAlign="center" mb="20">
          <Badge
            variant="solid"
            bg="whiteAlpha.100"
            color="gray.300"
            border="1px solid"
            borderColor="whiteAlpha.100"
            px="4"
            py="1.5"
            rounded="full"
            fontSize="xs"
            fontWeight="medium"
            letterSpacing="wider"
            mb="6"
            textTransform="uppercase"
          >
            So easy
          </Badge>
          <Heading
            as="h4"
            size={{ base: "lg", md: "2xl", lg: "3xl" }}
            fontWeight="bold"
            mb="4"
            textTransform="uppercase"
            letterSpacing="tight"
            lineHeight="1.2"
          >
            Three Simple Steps <br /> To Create With Sound
          </Heading>
        </Box>

        <SimpleGrid columns={{ base: 1, lg: 3 }} spacing="8">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: "easeOut",
              }}
            >
              <Box
                className="group"
                display="flex"
                flexDirection="column"
                alignItems="center"
                textAlign="center"
              >
                {/* 1:1 Image Container */}
                <Box
                  position="relative"
                  w="full"
                  aspectRatio="1/1"
                  mb="8"
                  rounded="3xl"
                  overflow="hidden"
                  border="1px solid"
                  borderColor="whiteAlpha.100"
                  bg="#111"
                  shadow="2xl"
                >
                  <Box
                    as="div"
                    position="relative"
                    w="full"
                    h="full"
                    transition="transform 0.7s"
                    _groupHover={{ transform: "scale(1.05)" }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  {/* Overlay gradient */}
                  <Box
                    position="absolute"
                    inset="0"
                    bgGradient="linear(to-t, blackAlpha.200, transparent)"
                    pointerEvents="none"
                  />
                </Box>

                <Box px="4">
                  <Text
                    fontSize="xs"
                    fontWeight="medium"
                    color="gray.500"
                    mb="2"
                    letterSpacing="wider"
                    textTransform="uppercase"
                  >
                    {item.step}
                  </Text>
                  <Heading
                    as="h3"
                    size="md"
                    fontWeight="bold"
                    mb="3"
                    letterSpacing="wide"
                    textTransform="uppercase"
                  >
                    {item.title}
                  </Heading>
                  <Text
                    color="gray.400"
                    fontSize="sm"
                    lineHeight="relaxed"
                    maxW="xs"
                    mx="auto"
                  >
                    {item.description}
                  </Text>
                </Box>
              </Box>
            </motion.div>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
