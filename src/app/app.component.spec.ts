import { render, screen } from '@testing-library/angular';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  // Setup centralizado: Elimina la repetición
  beforeEach(async () => {
    await render(AppComponent);
  });

  it('should render the app with the correct title for the user', async () => {
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveAccessibleName(/Hello, hcm-front-18/i);
  });

  it('should provide a navigation entry point (main)', async () => {
    const mainContent = screen.getByRole('main');
    expect(mainContent).toBeInTheDocument();
  });
});
