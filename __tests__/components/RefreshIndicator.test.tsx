import { render, screen } from '@testing-library/react';
import RefreshIndicator from '@/components/RefreshIndicator';

describe('RefreshIndicator', () => {
  it('renders the static overnight line without a countdown or an hour', () => {
    render(<RefreshIndicator />);
    expect(screen.getByText('Updated daily, usually overnight (UTC).')).toBeInTheDocument();
    expect(screen.queryByText(/Next refresh/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\d{2}:\d{2}/)).not.toBeInTheDocument();
  });

  it('has accessible text styling', () => {
    render(<RefreshIndicator />);
    expect(screen.getByText(/Updated daily/)).toHaveClass('text-xs', 'text-center');
  });
});
