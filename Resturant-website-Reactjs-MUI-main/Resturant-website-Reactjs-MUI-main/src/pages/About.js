import React from "react";
import Layout from "./../components/Layout/Layout";
import { Box, Typography } from "@mui/material";

const About = () => {
  return (
    <Layout>
      <Box
        sx={{
          display: "flex", 
          flexDirection: "row", 
          alignItems: "center", 
          justifyContent: "space-between", 
          my: 4,
          p: 2,
          "@media (max-width: 600px)": {
            flexDirection: "column", 
            textAlign: "center", 
          },
        }}
      >
        <Box sx={{ flex: 1, maxWidth: "50%", mr: 2 }}>
          <img
            src="https://jessartdecoration.com.au/cdn/shop/files/3_dd101930-0cb6-448a-a059-9a07c694dd11.jpg?crop=center&height=3000&v=1686229593&width=4000"
            alt="CoffeeCloud"
            width="100%" 
            height="auto" 
            style={{ borderRadius: "8px" }} 
          />
        </Box>

        <Box sx={{ flex: 1, maxWidth: "50%", ml: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", my: 2 }}>
            Welcome To CoffeeCloud
          </Typography>

          <Typography variant="body1" sx={{ textAlign: "justify" }}>
            Welcome to our CoffeeCloud cafe. A coffee cafe is a type of casual
            dining establishment where the primary offering is coffee, along with
            various other beverages like tea, hot chocolate, and specialty drinks.
            Key features of a coffee cafe include:
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            <strong>1. Atmosphere:</strong> Coffee cafes often aim to create a
            cozy, inviting ambiance where customers can relax, socialize, or work.
            The interior design might feature comfortable seating like sofas and
            chairs, as well as decor that fosters a calm, creative, or warm vibe.
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            <strong>2. Menu:</strong> The drink menu usually focuses on different
            types of coffee, including espresso, cappuccinos, lattes, cold brews,
            and flavored varieties. Many cafés also serve non-coffee drinks,
            including herbal teas and smoothies, along with a selection of pastries
            or snacks like croissants, cookies, or salads.
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            <strong>3. Community Space:</strong> Coffee cafes often serve as
            gathering spots for local communities, offering a space for people to
            meet friends, read, work on laptops, or hold small meetings. Many
            coffee cafes have free Wi-Fi, making them popular spots for remote
            workers and students.
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            <strong>4. Quality of Coffee:</strong> A distinguishing factor for
            many coffee cafes is the emphasis on high-quality coffee beans and
            expertly crafted coffee. Some cafes may roast their own beans, while
            others source from specialty roasters, ensuring a unique and flavorful
            experience for coffee lovers.
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            <strong>5. Artisan and Specialty Offerings:</strong> Many coffee
            cafes focus on offering artisan or specialty coffee drinks, with
            options such as pour-over brews, single-origin beans, or unique
            seasonal drinks.
          </Typography>
        </Box>
      </Box>
    </Layout>
  );
};

export default About;
