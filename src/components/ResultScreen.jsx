import { Box, Text, Stack, Button } from '@mantine/core';
import { QUESTIONS } from '../data/questions';
import classes from './ResultScreen.module.css';

export default function ResultScreen({ result, onRetry }) {
  const { validation, correctAnswers, passed } = result;

  return (
    <Box className={classes.screen}>
      <Text className={classes.icon}>{passed ? '🎉' : '😔'}</Text>

      <Box className={`${classes.scoreRing} ${passed ? classes.pass : classes.fail}`}>
        <Text fw={700} fz={32}>{correctAnswers}/{QUESTIONS.length}</Text>
      </Box>

      <Text className={`${classes.resultTitle} ${passed ? classes.pass : classes.fail}`}>
        {passed ? '¡Felicitaciones!' : 'Inténtalo de nuevo'}
      </Text>

      <Text className={classes.subtitle}>
        {passed
          ? `Obtuviste ${correctAnswers} respuestas correctas. ¡Has superado el umbral mínimo de 6!`
          : `Solo obtuviste ${correctAnswers} respuestas correctas. Necesitas al menos 6 para pasar.`}
      </Text>

      {passed && (
        <Box className={classes.invitationBanner}>
          ✉️ &nbsp;¡Tu invitación ha sido enviada exitosamente!
        </Box>
      )}

      <Box className={classes.breakdown}>
        <Text className={classes.breakdownTitle}>// Detalle por pregunta</Text>
        <Stack gap={8}>
          {QUESTIONS.map((q, i) => (
            <Box key={q.id} className={classes.breakdownItem}>
              <Text size="sm" c="dimmed">
                P{String(i + 1).padStart(2, '0')} — {q.text.slice(0, 38)}…
              </Text>
              <Text className={`${classes.badge} ${validation[i] ? classes.ok : classes.err}`}>
                {validation[i] ? '✓ Correcto' : '✗ Incorrecto'}
              </Text>
            </Box>
          ))}
        </Stack>
      </Box>

      <Button className={classes.retryBtn} variant="outline" onClick={onRetry}>
        ↺ &nbsp;Intentar de nuevo
      </Button>
    </Box>
  );
}
