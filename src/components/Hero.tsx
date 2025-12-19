"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Box, Button, Heading, Text } from "@chakra-ui/react";
// Removed unused imports like Container/Flex/Play if not used, 
// but keeping original structure to ensure it runs.

export default function Hero() {
    const [activeIndex, setActiveIndex] = useState(2); // Start with the middle card (index 2)

    const videos = [
        { id: 1, src: "/videos/1.mp4" },
        { id: 2, src: "/videos/2.mp4" },
        { id: 3, src: "/videos/3.mp4" },
        { id: 4, src: "/videos/4.mp4" },
        { id: 5, src: "/videos/5.mp4" },
    ];

    // Auto-rotate carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % videos.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [videos.length]);

    const getCardProps = (index: number) => {
        const diff = index - activeIndex;

        // Center card
        if (diff === 0) {
            return {
                x: 0,
                scale: 1,
                zIndex: 30,
                opacity: 1,
            };
        }

        // Immediate neighbors (+/- 1)
        if (Math.abs(diff) === 1) {
            return {
                x: `${diff * 60}%`,
                scale: 0.9,
                zIndex: 20,
                opacity: 1,
            };
        }

        // Outer neighbors (+/- 2)
        if (Math.abs(diff) === 2) {
            return {
                x: `${diff * 55}%`,
                scale: 0.8,
                zIndex: 10,
                opacity: 1,
            };
        }

        // Hide others
        return {
            x: 0,
            scale: 0,
            opacity: 0,
            display: "none"
        };
    };

    return (
        <Box
            as="section"
            position="relative"
            minH="100vh"
            display="flex"
            flexDirection="column"
            alignItems="center"
            pt={{ base: "32", md: "32" }}
            pb="20"
            px="4"
            bg="black"
            color="white"
            overflow="hidden"
        >

            {/* Top Label */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <Box mb="6">
                    <Text
                        color="#4E40F3"
                        fontWeight="bold"
                        letterSpacing="wider"
                        fontSize="sm"
                        textTransform="uppercase"
                    >
                        THE Industry COMPARISON
                    </Text>
                </Box>
            </motion.div>

            {/* Main Heading (H1) */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            >
                <Heading
                    as="h1"
                    size={{ base: "2xl", md: "4xl", lg: "4xl" }}
                    fontWeight="black"
                    textAlign="center"
                    maxW="5xl"
                    mx="auto"
                    lineHeight="tight"
                    mb="4"
                    textTransform="uppercase"
                >
                    TOPVIEW <span style={{ color: "#4E40F3" }}>VS</span> HEYGEN
                </Heading>
            </motion.div>

            {/* Subtitle (New Addition) */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
            >
                <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight="bold"
                    textAlign="center"
                    color="white"
                    mb="6"
                >
                    Built for Marketing, Not Just Avatars
                </Text>
            </motion.div>

            {/* Description Text (Shortened) */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
                <Text
                    color="gray.400"
                    textAlign="center"
                    maxW="3xl"
                    mx="auto"
                    fontSize={{ base: "sm", md: "lg" }}
                    lineHeight="relaxed"
                    mb="10"
                >
                    Topview goes beyond simple avatars to offer a complete AI marketing suite. From virtual try-ons and AI product photography to URL-to-video agents—create every e-commerce asset you need in one unified platform without switching tools.
                </Text>
            </motion.div>

            {/* CTA Button */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
                <Box mb="16">
                    <Button
                        bg="#4E40F3"
                        _hover={{ bg: "#6961FF", transform: "scale(1.05)" }}
                        color="white"
                        fontWeight="bold"
                        py="6"
                        px="8"
                        rounded="full"
                        display="flex"
                        alignItems="center"
                        gap="2"
                        transition="all 0.2s"
                        onClick={() => window.open("https://www.topview.ai/gen/ai-creation?type=imageToVideo", "_self")}
                    >
                        Start Creating Free
                    </Button>
                </Box>
            </motion.div>

            {/* Video Stack Visual - Functional Carousel */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                style={{ width: "100%", display: "flex", justifyContent: "center" }}
            >
                <Box
                    position="relative"
                    w="full"
                    maxW="4xl"
                    h={{ base: "400px", md: "500px" }}
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    mb="24"
                >
                    {videos.map((video, index) => {
                        const props = getCardProps(index);
                        const isActive = index === activeIndex;

                        return (
                            <motion.div
                                key={video.id}
                                onClick={() => !isActive && setActiveIndex(index)}
                                initial={false}
                                animate={props}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                style={{
                                    position: "absolute",
                                    width: isActive ? "280px" : "250px",
                                    aspectRatio: "9/16",
                                    borderRadius: "16px",
                                    overflow: "hidden",
                                    cursor: isActive ? "default" : "pointer",
                                    boxShadow: isActive ? "0 20px 50px rgba(78, 64, 243, 0.3)" : "none" // Added glow for active
                                }}
                            >
                                <Box position="relative" w="full" h="full">
                                    <video
                                        ref={(el) => {
                                            if (el) {
                                                el.play().catch(() => { });
                                            }
                                        }}
                                        src={video.src}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                    />

                                    {isActive && (
                                        <Box position="absolute" bottom="4" left="0" right="0" textAlign="center">
                                            <Button
                                                size="xs"
                                                bg="#4E40F3"
                                                _hover={{ bg: "#6961FF" }}
                                                color="white"
                                                fontWeight="bold"
                                                px="4"
                                                py="2"
                                                rounded="full"
                                                onClick={() => window.open("https://agent.topview.ai/home", "_self")}
                                            >
                                                Try This Template
                                            </Button>
                                        </Box>
                                    )}
                                </Box>
                            </motion.div>
                        );
                    })}
                </Box>
            </motion.div>

        </Box>
    );
}