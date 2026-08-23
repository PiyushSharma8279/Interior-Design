import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Components/Header/Header';

// Renders Header directly (rather than the full <App/>) so this smoke test
// doesn't pull in the whole page graph, including ESM-only libraries like
// Swiper that the CRA/Jest 27 toolchain can't transform out of the box.
test('renders the site header brand without crashing', () => {
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );
  const brandElements = screen.getAllByText(/Homespace/i);
  expect(brandElements.length).toBeGreaterThan(0);
});
