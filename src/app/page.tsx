import { Box } from "@chakra-ui/react";
import Hero from "@/components/Hero";
import ComparisonTable from "@/components/ComparisonTable";
import WhatIsTopview from "@/components/WhatIsTopview";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <Box
      as="main"
      minH="100vh"
      bg="black"
      color="white"
      sx={{ "::selection": { bg: "primary.300" } }}
    >
      <Hero />
      <ComparisonTable />
      <WhatIsTopview />
      <FAQ />
    </Box>
  );
}
