import LifeCalendar from '../components/LifeCalendar/LifeCalendar';
import { ErrorBoundary } from '../components/ErrorBoundary/ErrorBoundary';

export default function Home() {
  return (
    <ErrorBoundary>
      <LifeCalendar />
    </ErrorBoundary>
  );
}
