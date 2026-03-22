import { render, screen, fireEvent } from '@testing-library/react';
import Form from './Form';

test('affiche une erreur si champ vide', () => {
  render(<Form />);
  fireEvent.click(screen.getByText('Envoyer'));
  expect(screen.getByText('Champ obligatoire')).toBeInTheDocument();
});