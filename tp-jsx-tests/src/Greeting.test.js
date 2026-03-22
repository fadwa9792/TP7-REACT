import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Greeting from './Greeting';

test('affiche le message correct', () => {
  render(<Greeting name="Fadwa" />);
  expect(screen.getByText('Bonjour, Fadwa')).toBeInTheDocument();
});