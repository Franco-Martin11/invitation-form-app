import { Box, Text, Stack } from '@mantine/core';
import classes from './QuestionCard.module.css';

export default function QuestionCard({ question, index, selected, onSelect }) {
  return (
    <Box className={`${classes.card} ${selected ? classes.answered : ''}`}>
      <Text className={classes.number}>
        Pregunta {String(index + 1).padStart(2, '0')}
      </Text>
      <Text className={classes.questionText}>{question.text}</Text>
      <Stack gap={10}>
        {question.options.map((opt) => (
          <label
            key={opt.key}
            className={`${classes.option} ${selected === opt.key ? classes.selected : ''}`}
            onClick={() => onSelect(opt.key)}
          >
            <input type="radio" name={`q${index}`} value={opt.key} readOnly style={{ display: 'none' }} />
            <span className={classes.bullet}>
              <span className={classes.bulletInner} />
            </span>
            <Text className={classes.optionKey}>{opt.key}</Text>
            <Text className={classes.optionLabel}>{opt.label}</Text>
          </label>
        ))}
      </Stack>
    </Box>
  );
}
