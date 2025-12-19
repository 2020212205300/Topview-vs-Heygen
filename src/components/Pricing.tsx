"use client";

import { useState } from "react";
import { Box, Button, Container, Flex, Heading, Text, SimpleGrid, Icon, Badge, Stack, List, ListItem, ListIcon } from "@chakra-ui/react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
    {
        name: "Free",
        price: "$0",
        period: "/month",
        desc: "No charges",
        features: ["10 credits / day (Watermarked)"],
        button: "Select Plan",
        highlight: false
    },
    {
        name: "Basic",
        price: "$9",
        period: "/month",
        desc: "Billed monthly",
        features: ["150 credits / month", "Access to selected ad models", "Access to all product tools", "Concurrent: Video 2 & Image 2", "Limited commercial license"],
        button: "Select Plan",
        highlight: false
    },
    {
        name: "Pro",
        price: "$29",
        period: "/month",
        desc: "Billed monthly",
        features: ["600 credits / month", "Access to all Seedance models", "Access to all image tools", "Concurrent: Video 3 & Image 4", "Unlimited Product Generations", "Full Commercial License"],
        button: "Select Plan",
        highlight: true
    },
    {
        name: "Ultimate",
        price: "$39",
        period: "/month",
        desc: "Renews at $49/mo next month",
        features: ["1200 credits / month", "Access to all video models", "Concurrent: Video 4 & Image 8", "Early access to advanced AI", "Seedance 1.5 Pro Max: 2K Res", "Priority Rendering"],
        button: "Select Plan",
        highlight: false,
        badge: "Expert Choice"
    }
];

export default function Pricing() {
    const [annual, setAnnual] = useState(false);

    return (
        <Box as="section" id="pricing" py="24" bg="#050505" color="white">
            <Container maxW="7xl" px={{ base: 4, sm: 6, lg: 8 }}>
                <Box textAlign="center" mb="16">
                    <Heading 
                        as="h2" 
                        size={{ base: "xl", md: "3xl", lg: "4xl" }} 
                        fontWeight="black" 
                        textTransform="uppercase" 
                        mb="4"
                    >
                        Choose Your Plan
                    </Heading>
                    <Text color="gray.400" fontSize="lg" maxW="2xl" mx="auto">
                        Unlock the full power of Wan 2.6 and Topview. Scale your video production with flexible plans designed for creators and teams.
                    </Text>
                    
                    {/* Toggle Switch Placeholder - Logic to be added if needed */}
                    <Flex justify="center" align="center" mt="8" gap="4">
                        <Text color={!annual ? "white" : "gray.500"} fontWeight="bold">Monthly</Text>
                        <Box 
                            as="button" 
                            onClick={() => setAnnual(!annual)}
                            w="14" 
                            h="8" 
                            bg="whiteAlpha.200" 
                            rounded="full" 
                            position="relative" 
                            transition="all 0.2s"
                        >
                            <Box 
                                position="absolute" 
                                left={annual ? "calc(100% - 1.75rem)" : "0.25rem"} 
                                top="0.25rem" 
                                w="6" 
                                h="6" 
                                bg="white" 
                                rounded="full" 
                                transition="all 0.2s"
                            />
                        </Box>
                        <Text color={annual ? "white" : "gray.500"} fontWeight="bold">Yearly <Badge colorScheme="green" ml="1">Save 20%</Badge></Text>
                    </Flex>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing="8">
                    {plans.map((plan, index) => (
                         <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ height: "100%" }}
                        >
                            <Box 
                                h="full"
                                bg={plan.highlight ? "whiteAlpha.100" : "transparent"} 
                                border="1px solid" 
                                borderColor={plan.highlight ? "#4E40F3" : "whiteAlpha.200"} 
                                rounded="2xl" 
                                p="8" 
                                position="relative" 
                                display="flex" 
                                flexDirection="column"
                                _hover={{ transform: "translateY(-4px)", borderColor: "#4E40F3", bg: "whiteAlpha.50" }}
                                transition="all 0.2s"
                            >
                                {plan.badge && (
                                    <Badge 
                                        position="absolute" 
                                        top="-3" 
                                        right="8" 
                                        bg="#4E40F3" 
                                        color="white" 
                                        px="3" 
                                        py="1" 
                                        rounded="full" 
                                        fontSize="xs"
                                    >
                                        {plan.badge}
                                    </Badge>
                                )}

                                <Box mb="6">
                                    <Heading as="h3" size="md" fontWeight="bold" mb="2">{plan.name}</Heading>
                                    <Flex align="baseline" gap="1">
                                        <Text fontSize="4xl" fontWeight="bold">{plan.price}</Text>
                                        <Text color="gray.500" fontSize="sm">{plan.period}</Text>
                                    </Flex>
                                    <Text color="gray.400" fontSize="sm" mt="2">{plan.desc}</Text>
                                </Box>

                                <List spacing="4" mb="8" flex="1">
                                    {plan.features.map((feature, i) => (
                                        <ListItem key={i} display="flex" alignItems="flex-start" color="gray.300" fontSize="sm">
                                            <ListIcon as={Check} color="#4E40F3" mt="0.5" />
                                            {feature}
                                        </ListItem>
                                    ))}
                                </List>

                                <Button 
                                    w="full" 
                                    variant={plan.highlight ? "solid" : "outline"} 
                                    bg={plan.highlight ? "#4E40F3" : "transparent"} 
                                    borderColor={!plan.highlight ? "whiteAlpha.300" : "transparent"}
                                    color="white" 
                                    _hover={{ bg: plan.highlight ? "#6961FF" : "whiteAlpha.100" }}
                                    onClick={() => window.open("https://www.topview.ai/gen/ai-creation?type=imageToVideo", "_self")}
                                >
                                    {plan.button}
                                </Button>
                            </Box>
                        </motion.div>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
