"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  Icon,
} from "@chakra-ui/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the main difference between Topview and HeyGen?",
    answer:
      "The main difference is their core focus. Topview is built for AI video marketing and commercial content at scale, especially for e-commerce and performance marketing. HeyGen focuses on AI avatar-led videos, ideal for presentations, training, and multilingual spokesperson content.",
  },
  {
    question: "Is Topview better than HeyGen for marketing videos?",
    answer:
      "For marketing and advertising use cases, yes. Topview is designed to generate conversion-focused videos using product images, references, and marketing logic, while HeyGen is better suited for talking-head or avatar presentation videos.",
  },
  {
    question: "Can Topview create avatar videos like HeyGen?",
    answer:
      "Yes, Topview fully supports AI avatar videos, while also being optimized for product showcases, UGC-style ads, and social commerce videos on platforms like TikTok, Instagram, and YouTube.",
  },
  {
    question: "Does Topview use AI avatars?",
    answer:
      "Yes. Topview’s AI avatars are specifically optimized for marketing and product-driven content, including holding products, realistic demonstrations, and influencer-style selling formats.",
  },
  {
    question: "Is Topview suitable for enterprise teams?",
    answer:
      "Yes. Topview is designed for enterprise-level marketing teams, offering scalability, automation, and workflows suitable for high-volume video campaigns. Many companies use Topview to replace or reduce traditional video production costs. If you need any assistance with Enterprise packages, please reach out to us at official@topview.ai.",
  },
  {
    question: "Is Topview or HeyGen easier to use?",
    answer:
      "Both platforms are user-friendly, but they serve different workflows: HeyGen works well for quick script-to-avatar videos. Topview is optimized for marketers who want complete, ready-to-publish videos with minimal manual editing.",
  },
  {
    question: "Which is better for e-commerce sellers: Topview or HeyGen?",
    answer:
      "Topview is a better choice for e-commerce sellers. It is built specifically for product ads, social commerce, and performance marketing, while HeyGen is more commonly used for educational, internal, or presentation-style content.",
  },
  {
    question: "Which AI video tool is better for social media ads?",
    answer:
      "Topview is better optimized for social media advertising, including TikTok, Instagram Reels, YouTube Shorts, and paid campaigns. It focuses on hook creation, product visibility, and short-form video performance.",
  },
  {
    question: "Is Topview a good HeyGen alternative?",
    answer:
      "Yes. Topview is a strong HeyGen alternative, especially for businesses focused on AI video marketing, product ads, and scalable content production rather than only avatar-led videos.",
  },
];

export default function FAQ() {
  return (
    <Box as="section" py="24" bg="#050505" color="white">
      <Container maxW="3xl" px={{ base: 4, sm: 6, lg: 8 }}>
        <Box textAlign="center" mb="16">
          <Heading
            as="h2"
            size={{ base: "lg", md: "2xl" }}
            fontWeight="bold"
            mb="4"
          >
            Frequently Asked Questions
          </Heading>
          <Text color="gray.400">
            Common questions about Topview vs HeyGen for AI video marketing.
          </Text>
        </Box>

        <Accordion
          allowToggle
          defaultIndex={[0]}
          display="flex"
          flexDirection="column"
          gap="4"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              border="1px solid"
              borderColor="whiteAlpha.100"
              bg="whiteAlpha.50"
              rounded="2xl"
              overflow="hidden"
              mb="0" /* Reset default mb */
            >
              {({ isExpanded }) => (
                <>
                  <AccordionButton p="6" _hover={{ bg: "whiteAlpha.100" }}>
                    <Box
                      flex="1"
                      textAlign="left"
                      fontSize="lg"
                      fontWeight="medium"
                      mr="4"
                    >
                      {faq.question}
                    </Box>
                    <Icon
                      as={isExpanded ? Minus : Plus}
                      w="5"
                      h="5"
                      color={isExpanded ? "#4E40F3" : "gray.400"}
                    />
                  </AccordionButton>
                  <AccordionPanel
                    pb="6"
                    px="6"
                    pt="0"
                    color="gray.400"
                    borderTopWidth={isExpanded ? "1px" : "0"}
                    borderTopColor="whiteAlpha.100"
                  >
                    <Box pt="4">{faq.answer}</Box>
                  </AccordionPanel>
                </>
              )}
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Box>
  );
}
