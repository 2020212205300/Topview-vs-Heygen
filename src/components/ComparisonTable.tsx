"use client";

import {
    Box,
    Container,
    Heading,
    Text,
    Flex,
    Icon,
    Badge,
    Grid,
    GridItem,
    VStack,
} from "@chakra-ui/react";
import { CheckCircle2, XCircle, AlertCircle, Zap, Star } from "lucide-react";
import { motion } from "framer-motion";

// 定义数据接口
interface ComparisonItem {
    feature: string;
    topview: string | boolean;
    heygen: string | boolean;
    isHeader?: boolean;
}

const comparisonData: ComparisonItem[] = [
    // ... 保持你的数据完全不变 ...
    // 为了节省篇幅，这里假设引用了你上面提供的完整 comparisonData 数组
    { feature: "AI Avatars & Voice", topview: "", heygen: "", isHeader: true },
    {
        feature: "Avatar Library",
        topview: "1,000+ avatars designed for e-commerce ads, grouped by product categories",
        heygen: "1,000+ general-purpose avatars, grouped in basic styles",
    },
    {
        feature: "Avatar Style Optimization",
        topview: "Styles, framing, and poses designed for various product categories and ad types",
        heygen: "Generic avatars for corporate training and education; not optimized for short-form ad",
    },
    { feature: "Upload Image as Avatar", topview: true, heygen: true },
    {
        feature: "Upload Video as Avatar",
        topview: "Unlimited cloning without identity verification",
        heygen: "Limited to 1–3 avatars per user; real-person verification required",
    },
    {
        feature: "AI-Designed Avatars",
        topview: "Built-in prompts and styles for short-form ad avatars; consistent character IP",
        heygen: "Users must write prompts themselves; avatars are formal/AI-like; no consistency",
    },
    {
        feature: "Consistent Avatar IP",
        topview: "Maintains character identity across creations; supports character swap",
        heygen: "Cannot maintain a consistent character IP; only fixed avatars",
    },
    {
        feature: "Product Avatar",
        topview: "High realism; controllable size/placement; supports complex interactions (head-worn, etc.)",
        heygen: "Low product fidelity; no size control; only hand-held posture",
    },
    {
        feature: "Create Your Own AI Avatars",
        topview: "Presets for short-video composition, backgrounds, and clothing",
        heygen: "Prompt‑only input; users write everything manually",
    },
    {
        feature: "Video Lip Sync",
        topview: "Unlimited cloning; pay only by video length",
        heygen: "Limited clones (only 1-3)",
    },
    {
        feature: "AI Voice Library",
        topview: "Cloned from real short-video ad voiceovers; natural conversational selling tone",
        heygen: "More formal, presentation-style voices",
    },
    { feature: "Clone Your Own Voice", topview: true, heygen: true },

    // Video Agent
    { feature: "Video Agent", topview: "", heygen: "", isHeader: true },
    {
        feature: "Agent Use Case",
        topview: "Optimized for e-commerce ads (≤1 min); built specifically for virality and conversions",
        heygen: "Designed for longer storytelling videos; limited product demo capability",
    },
    {
        feature: "Agent Interaction",
        topview: "Step-by-step guidance: confirms product info, goals, and script before generation",
        heygen: "Generates video directly from initial input; no mid-creation intervention",
    },
    {
        feature: "Video Cloning",
        topview: "Reference video can be adapted to a new product, replicating script and style",
        heygen: false,
    },
    {
        feature: "Supported Video Types",
        topview: "Voice-over, product demos, TVC-style, music-synced, micro-stories, one-take",
        heygen: "Only avatar-led + B-roll combination; cannot support most short-form formats",
    },
    {
        feature: "Ad Library",
        topview: "5M+ trending TikTok ads with one-click replication; official templates",
        heygen: "Mostly storytelling; lacks ad-related examples",
    },

    // AI Image & AI Video Generation
    { feature: "AI Image & AI Video Generation", topview: "", heygen: "", isHeader: true },
    {
        feature: "All-in-One AI Image Model",
        topview: "Full suite using latest models (Google, OpenAI, etc.)",
        heygen: false,
    },
    {
        feature: "All-in-One AI Video Model",
        topview: "Full suite using latest models (early access to leading providers)",
        heygen: false,
    },
    {
        feature: "Product Photography",
        topview: "Specialized for e-commerce; replaces traditional photoshoots",
        heygen: false,
    },
    {
        feature: "Virtual Try-on",
        topview: "High-quality model shots for apparel, jewelry, etc. without live models",
        heygen: false,
    },

    // Other Tools
    { feature: "Other Tools", topview: "", heygen: "", isHeader: true },
    {
        feature: "Character Swap",
        topview: "Swap full head and body—not just faces; supports locking product areas",
        heygen: false,
    },
    { feature: "Face Swap", topview: true, heygen: true },

    // Ideal Use Cases
    { feature: "Ideal Use Cases", topview: "", heygen: "", isHeader: true },
    { feature: "E-commerce & Product Ads", topview: true, heygen: false },
    { feature: "High-Volume Marketing Campaigns", topview: true, heygen: false },
    { feature: "Training, Explainer & Multilingual", topview: true, heygen: true },
    { feature: "Social Media & Engagement", topview: true, heygen: true },
];

// 渲染内容的辅助组件
const RenderContent = ({ value, isTopview = false }: { value: string | boolean; isTopview?: boolean }) => {
    if (value === true) {
        return (
            <Flex align="center" gap={3}>
                <Icon as={CheckCircle2} color={isTopview ? "#4E40F3" : "green.500"} w={6} h={6} flexShrink={0} />
                <Text fontSize="md" fontWeight="bold" color={isTopview ? "white" : "gray.300"}>Included</Text>
            </Flex>
        );
    }
    if (value === false) {
        return (
            <Flex align="center" gap={3}>
                <Icon as={XCircle} color="red.500" w={6} h={6} flexShrink={0} />
                <Text fontSize="md" color="gray.500">Not Supported</Text>
            </Flex>
        );
    }
    if (typeof value === "string" && value.startsWith("⚠")) {
        return (
            <Flex align="start" gap={3}>
                <Icon as={AlertCircle} color="orange.400" w={5} h={5} mt={1} flexShrink={0} />
                <Text fontSize="sm" color="gray.400" lineHeight="tall">{value.replace("⚠", "").trim()}</Text>
            </Flex>
        )
    }
    return (
        <Text
            fontSize={{ base: "sm", md: "sm" }}
            color={isTopview ? "gray.100" : "gray.400"}
            lineHeight="1.6"
        >
            {value}
        </Text>
    );
};

export default function ComparisonGrid() {
    return (
        <Box as="section" py="24" bg="black" color="white" overflow="hidden">
            <Container maxW="7xl" px={{ base: 4, sm: 6, lg: 8 }}>
                {/* 头部区域 */}
                <Box textAlign="center" mb="20">
                    <Badge
                        variant="subtle"
                        bg="rgba(78, 64, 243, 0.1)"
                        color="#4E40F3"
                        border="1px solid"
                        borderColor="rgba(78, 64, 243, 0.2)"
                        px="4"
                        py="1.5"
                        rounded="full"
                        fontSize="sm"
                        fontWeight="bold"
                        mb="4"
                        textTransform="uppercase"
                    >
                        Feature Breakdown
                    </Badge>
                    <Heading
                        as="h2"
                        size={{ base: "xl", md: "2xl" }}
                        fontWeight="black"
                        mb="6"
                        textTransform="uppercase"
                    >
                        Why Marketing Experts Choose <br />
                        <Text as="span" color="#4E40F3">Topview Over HeyGen</Text>
                    </Heading>
                    <Text color="gray.400" fontSize="lg" maxW="3xl" mx="auto">
                        See exactly how Topview outperforms in e-commerce workflows compared to generic avatar platforms.
                    </Text>
                </Box>

                {/* Grid Header (仅在桌面端显示) */}
                <Grid
                    templateColumns="20% 40% 40%"
                    gap={6}
                    mb={8}
                    display={{ base: "none", md: "grid" }}
                    borderBottom="1px solid"
                    borderColor="whiteAlpha.200"
                    pb={4}
                >
                    <GridItem>
                        <Text color="gray.500" fontWeight="bold" fontSize="sm" textTransform="uppercase" letterSpacing="widest">Feature</Text>
                    </GridItem>
                    {/* 👇 修改点 1：Topview 标题增加居中对齐 */}
                    <GridItem display="flex" justifyContent="center">
                        <Flex align="center" gap={2}>
                            <Text color="#4E40F3" fontWeight="black" fontSize="xl" letterSpacing="tight">Topview</Text>
                            <Badge bg="#4E40F3" color="white" rounded="full" fontSize="xs" px={2}>WINNER</Badge>
                        </Flex>
                    </GridItem>

                    {/* 👇 修改点 2：HeyGen 标题增加居中对齐 */}
                    <GridItem display="flex" justifyContent="center">
                        <Text color="gray.400" fontWeight="bold" fontSize="xl">HeyGen</Text>
                    </GridItem>
                </Grid>
                {/* Content Rows */}
                <VStack spacing={{ base: 12, md: 0 }} align="stretch">
                    {comparisonData.map((item, idx) => {
                        // Section Header
                        if (item.isHeader) {
                            return (
                                <Box key={idx} pt={{ base: 4, md: 10 }} pb={6}>
                                    <Flex align="center" gap={4}>
                                        <Box h="1px" flex={1} bg="whiteAlpha.200" />
                                        <Flex align="center" gap={2} color="white" bg="whiteAlpha.100" px={4} py={1} rounded="full" border="1px solid" borderColor="whiteAlpha.200">
                                            <Icon as={Zap} w={4} h={4} color="#4E40F3" fill="#4E40F3" />
                                            <Text fontWeight="bold" fontSize="sm" textTransform="uppercase" letterSpacing="widest">
                                                {item.feature}
                                            </Text>
                                        </Flex>
                                        <Box h="1px" flex={1} bg="whiteAlpha.200" />
                                    </Flex>
                                </Box>
                            );
                        }

                        // Comparison Row
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.4 }}
                            >
                                <Grid
                                    templateColumns={{ base: "1fr", md: "20% 40% 40%" }}
                                    gap={{ base: 4, md: 6 }}
                                    py={{ base: 0, md: 6 }}
                                    borderBottom={{ base: "none", md: "1px solid" }}
                                    borderColor="whiteAlpha.50"
                                    alignItems="start" // 文字顶部对齐，防止高度不一致看起来乱
                                >
                                    {/* 1. Feature Name Column */}
                                    <GridItem mb={{ base: 2, md: 0 }}>
                                        <Text
                                            fontWeight="bold"
                                            fontSize={{ base: "lg", md: "md" }}
                                            color="white"
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                        >
                                            {/* Mobile icon decoration */}
                                            <Box as="span" w="1" h="1" bg="#4E40F3" rounded="full" display={{ base: "inline-block", md: "none" }} />
                                            {item.feature}
                                        </Text>
                                    </GridItem>

                                    {/* 2. Topview Column (Highlighted) */}
                                    <GridItem>
                                        <Box
                                            bg="#0F0F0F"
                                            p={6}
                                            rounded="xl"
                                            border="1px solid"
                                            borderColor="#4E40F3"
                                            position="relative"
                                            boxShadow="0 0 30px rgba(78, 64, 243, 0.1)"
                                            height="100%"
                                        >
                                            {/* Mobile Label */}
                                            <Text display={{ base: "block", md: "none" }} color="#4E40F3" fontWeight="bold" fontSize="xs" mb={2} textTransform="uppercase">
                                                Topview
                                            </Text>

                                            <RenderContent value={item.topview} isTopview={true} />

                                            {/* Corner Decoration */}
                                            <Box position="absolute" top="-1px" right="-1px" w={4} h={4} borderTop="2px solid" borderRight="2px solid" borderColor="#4E40F3" borderTopRightRadius="xl" opacity={0.5} />
                                            <Box position="absolute" bottom="-1px" left="-1px" w={4} h={4} borderBottom="2px solid" borderLeft="2px solid" borderColor="#4E40F3" borderBottomLeftRadius="xl" opacity={0.5} />
                                        </Box>
                                    </GridItem>

                                    {/* 3. HeyGen Column (Standard) */}
                                    <GridItem>
                                        <Box
                                            bg="whiteAlpha.50"
                                            p={6}
                                            rounded="xl"
                                            border="1px solid"
                                            borderColor="whiteAlpha.100"
                                            height="100%"
                                        >
                                            {/* Mobile Label */}
                                            <Text display={{ base: "block", md: "none" }} color="gray.500" fontWeight="bold" fontSize="xs" mb={2} textTransform="uppercase">
                                                HeyGen
                                            </Text>

                                            <RenderContent value={item.heygen} />
                                        </Box>
                                    </GridItem>
                                </Grid>
                            </motion.div>
                        );
                    })}
                </VStack>
            </Container>
        </Box>
    );
}