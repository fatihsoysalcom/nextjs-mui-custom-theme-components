import React from 'react';
import Head from 'next/head';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

// 1. Custom Theme Definition (demonstrates a "small improvement" for consistent branding/UX)
// This allows centralizing design tokens and component overrides, improving DX and UX consistency.
const customTheme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // A nice blue
    },
    secondary: {
      main: '#dc004e', // A vibrant red
    },
    background: {
      default: '#f4f6f8', // Light grey background
    },
  },
  typography: {
    h4: {
      fontWeight: 600,
      marginBottom: '1rem',
    },
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8, // Rounded buttons for a softer look
          textTransform: 'none', // Keep original casing
        },
      },
    },
  },
});

export default function Home() {
  return (
    // 2. ThemeProvider and CssBaseline for consistent styling (DX/UX improvement)
    // Wrapping the app with ThemeProvider ensures all MUI components use the custom theme.
    // CssBaseline resets CSS to provide a consistent baseline across browsers.
    <ThemeProvider theme={customTheme}>
      <CssBaseline />
      <Head>
        <title>Next.js & MUI Example</title>
        <meta name="description" content="A minimal Next.js and Material-UI example" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* 3. AppBar for navigation (common UI component, good UX) */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            create-next-mui Demo
          </Typography>
          <Button color="inherit">Home</Button>
          <Button color="inherit">About</Button>
        </Toolbar>
      </AppBar>

      {/* 4. Main content container using MUI components */}
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ my: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 3 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Welcome to Next.js with Material-UI!
          </Typography>
          <Typography variant="body1" paragraph>
            This example demonstrates how to integrate Next.js and Material-UI, showcasing common components and custom theming.
            Small improvements like a well-defined theme and reusable components significantly enhance both developer experience (DX) and user experience (UX).
          </Typography>
          <Typography variant="body1" paragraph>
            Material-UI provides a comprehensive set of UI components that are easy to customize and use, accelerating development.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button variant="contained" color="primary">
              Get Started
            </Button>
            <Button variant="outlined" color="secondary">
              Learn More
            </Button>
          </Box>
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Powered by{' '}
              <Link href="https://nextjs.org/" target="_blank" rel="noopener noreferrer">
                Next.js
              </Link>{' '}
              and{' '}
              <Link href="https://mui.com/" target="_blank" rel="noopener noreferrer">
                MUI
              </Link>
            </Typography>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}
