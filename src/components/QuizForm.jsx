import { useState } from 'react';
import { Stack, Text, Box, Button, Progress } from '@mantine/core';
import { QUESTIONS, CORRECT_ANSWERS } from '../data/questions';
import QuestionCard from './QuestionCard';
import ResultScreen from './ResultScreen';
import classes from './QuizForm.module.css';

function sendInvitation() {
  console.log('✉️ Invitación enviada');
}

function evaluateAnswers(answers) {
  const validation = answers.map((ans, i) => ans === CORRECT_ANSWERS[i]);
  const correctAnswers = validation.filter(Boolean).length;
  const passed = correctAnswers >= 6;
  if (passed) sendInvitation();
  return { validation, correctAnswers, passed };
}

export default function QuizForm() {
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [result, setResult] = useState(null);

  const answered = answers.filter(Boolean).length;
  const total = QUESTIONS.length;

  const selectOption = (qIndex, key) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = key;
      return next;
    });
  };

  const handleSubmit = () => setResult(evaluateAnswers(answers));

  const handleRetry = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (result) {
    return <ResultScreen result={result} onRetry={handleRetry} />;
  }

  return (
    <Stack gap={0}>
      {/* Header */}
      <Box ta="center" mb={40}>
        <Text className={classes.eyebrow}>// evaluación de conocimiento</Text>
        <Text className={classes.title}>Trivia de Conocimiento General</Text>
        <Text className={classes.subtitle}>
          Responde correctamente al menos 6 preguntas para obtener tu invitación.
        </Text>
      </Box>

      {/* Progress */}
      <Box mb={36}>
        <Box className={classes.progressMeta}>
          <Text size="xs" ff="monospace" c="dimmed">Progreso</Text>
          <Text size="xs" ff="monospace" c="dimmed">{answered} / {total} respondidas</Text>
        </Box>
        <Progress
          value={(answered / total) * 100}
          size={4}
          radius="xl"
          styles={{
            root: { background: 'var(--border)' },
            section: { background: 'linear-gradient(90deg, var(--accent), #9b8ef5)' },
          }}
        />
      </Box>

      {/* Questions */}
      <Stack gap={16}>
        {QUESTIONS.map((q, qi) => (
          <QuestionCard
            key={q.id}
            question={q}
            index={qi}
            selected={answers[qi]}
            onSelect={(key) => selectOption(qi, key)}
          />
        ))}
      </Stack>

      {/* Submit */}
      <Box ta="center" mt={32}>
        <Button
          className={classes.submitBtn}
          disabled={answered < total}
          onClick={handleSubmit}
          size="md"
        >
          Enviar respuestas →
        </Button>
        {answered < total && (
          <Text size="xs" c="dimmed" mt={10}>
            Faltan {total - answered} preguntas por responder
          </Text>
        )}
      </Box>
    </Stack>
  );
}
