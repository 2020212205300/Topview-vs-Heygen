"use client";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  Button,
  Image,
  Stack,
} from "@chakra-ui/react";

export default function Ecommerce() {
  const features = [
    {
      title: "NATIVE AUDIO GENERATION",
      description:
        "Generate complete videos with synchronized dialogue, sound effects, and ambient audio in a single step. No post-production needed—Topview with Wan 2.6 delivers immersive multimodal audio-visual experiences instantly.",
      image: "/images/feature1.png",
    },
    {
      title: "SYNCHRONIZED LIP-SYNC",
      description:
        "Create natural-sounding speech with emotions, tones, rhythm, and volume control—from soft whispers to dramatic screams. Wan 2.6 ensures mouth movements match words perfectly through precision lip-sync for realistic, cinematic-quality marketing videos.",
      image: "/images/feature2.png",
    },
    {
      title: "FULL AUDIO SPECTRUM",
      description:
        "Produce speech, singing, and rapping in multiple styles, plus environmental sounds like glass shattering, fire crackling, and ocean waves. Wan 2.6 delivers rich, layered and perfectly synced audio for engaging, professional content.",
      image: "/images/feature3.png",
    },
  ];

  return (
    <Box as="section" py="24" bg="black" color="white">
      <Container maxW="7xl" px={{ base: 4, sm: 6, lg: 8 }}>
        {/* Section Header */}
        <Box textAlign="center" mb="20">
          <Heading
            as="h4"
            size={{ base: "lg", md: "2xl", lg: "3xl" }}
            fontWeight="bold"
            textTransform="uppercase"
            lineHeight="tight"
          >
            WAN 2.6: MULTIMODAL POWER FOR NEXT-LEVEL CONTENT
          </Heading>
          <Text
            color="gray.400"
            fontSize="lg"
            mt="4"
            maxW="4xl"
            mx="auto"
            textAlign="center"
            lineHeight="snug"
          >
            Transform your e-commerce strategy with cinematic visuals and
            perfectly timed native audio—delivered by the Wan 2.6 engine and
            Topview&apos;s professional workflow.
          </Text>
        </Box>

        {/* Cards Container */}
        <Stack spacing="8">
          {features.map((feature, index) => (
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
              <Flex
                direction={{ base: "column", md: "row" }}
                align="center"
                gap={{ base: 8, md: 16 }}
                bg="#121212"
                rounded="3xl"
                p={{ base: 6, md: 12 }}
                border="1px solid"
                borderColor="whiteAlpha.100"
                _hover={{ borderColor: "whiteAlpha.200" }}
                transition="border-color 0.2s"
              >
                {/* Text Content */}
                <Box flex="1" textAlign="left">
                  <Heading
                    as="h6"
                    size={{ base: "lg", md: "xl" }}
                    fontWeight="bold"
                    textTransform="uppercase"
                    lineHeight="tight"
                    mb="6"
                  >
                    {feature.title}
                  </Heading>
                  <Text
                    color="gray.400"
                    fontSize="lg"
                    lineHeight="relaxed"
                    maxW="xl"
                  >
                    {feature.description}
                  </Text>
                  <Button
                    bg="#4E40F3"
                    _hover={{ bg: "#6961FF", transform: "scale(1.05)" }}
                    color="white"
                    fontWeight="bold"
                    py="6"
                    px="6"
                    rounded="full"
                    mt="6"
                    display="flex"
                    alignItems="center"
                    gap="2"
                    onClick={() =>
                      window.open(
                        "https://www.topview.ai/gen/ai-creation?type=imageToVideo",
                        "_self"
                      )
                    }
                  >
                    Create now
                  </Button>
                </Box>

                {/* Image Content */}
                <Box
                  w={{ base: "full", md: "400px" }}
                  aspectRatio="1/1"
                  flexShrink={0}
                  rounded="2xl"
                  overflow="hidden"
                  bg="whiteAlpha.100"
                >
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    w="full"
                    h="full"
                    objectFit="cover"
                    transition="transform 0.7s"
                    _hover={{ transform: "scale(1.05)" }}
                  />
                </Box>
              </Flex>
            </motion.div>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
