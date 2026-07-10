import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import PromoBanner from './components/PromoBanner/PromoBanner';
import Hero from './components/Hero/Hero';
import CourseOffer from './components/CourseOffer/CourseOffer';
import ResultsGallery from './components/ResultsGallery/ResultsGallery';
import Footer from './components/Footer/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp/FloatingWhatsApp';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7c4dff',
    },
    secondary: {
      main: '#348cff',
    },
    background: {
      default: '#07070a',
      paper: '#111118',
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PromoBanner />
      <main>
        <Hero />
        <CourseOffer />
        <ResultsGallery />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </ThemeProvider>
  );
}

export default App;
