import { Container, Box } from '@mantine/core';
import QuizForm from './components/QuizForm';

export default function App() {
  return (
    <>
      <div className="deco deco-1" />
      <div className="deco deco-2" />
      <Container size="sm" py={40} pb={80} style={{ position: 'relative', zIndex: 1 }}>
        <Box maw={680} mx="auto">
          <QuizForm />
        </Box>
      </Container>
    </>
  );
}
