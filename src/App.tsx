import { Component, lazy, Suspense, useState } from 'react';
import type { ReactNode } from 'react';
import { Layout } from './components/Layout';
import { TopicIndex } from './components/TopicIndex';
import type { Topic } from './data/topics';
import { GameStateProvider } from './context/GameStateContext';
import { AppMode } from './types';

const LearnContainer = lazy(() => import('./features/learn/LearnContainer')
  .then(module => ({ default: module.LearnContainer })));
const PracticeContainer = lazy(() => import('./features/practice/PracticeContainer')
  .then(module => ({ default: module.PracticeContainer })));
const MasteryContainer = lazy(() => import('./features/mastery/MasteryContainer')
  .then(module => ({ default: module.MasteryContainer })));
const TestMeContainer = lazy(() => import('./features/testMe/TestMeContainer')
  .then(module => ({ default: module.TestMeContainer })));

class ActivityErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="card">
          <p role="alert">This activity couldn’t load. Reload the page to try again.</p>
          <button type="button" className="btn-primary" onClick={() => window.location.reload()}>Reload page</button>
        </div>
      );
    }
    return this.props.children;
  }
}

interface Navigation {
  mode: AppMode;
  topic?: Topic;
  returnTo?: Topic;
  visit: number;
}

function App() {
  const [{ mode, topic, returnTo, visit }, setNavigation] = useState<Navigation>({ mode: AppMode.LEARN, visit: 0 });

  const navigate = (mode: AppMode, topic?: Topic, returnTo?: Topic) => {
    setNavigation(previous => ({ mode, topic, returnTo, visit: previous.visit + 1 }));
    if (!returnTo) window.scrollTo(0, 0);
  };

  const goHome = () => navigate(AppMode.LEARN);
  const goToTopics = () => navigate(mode, undefined, topic);

  const renderContent = () => {
    if (mode === AppMode.TEST_ME) return <TestMeContainer onHome={goHome} />;
    if (!topic) return <TopicIndex mode={mode} returnTo={returnTo} onSelect={topic => navigate(mode, topic)} />;

    switch (mode) {
      case AppMode.LEARN:
        return <LearnContainer topic={topic} onBack={goToTopics} onPractice={skill => navigate(AppMode.PRACTICE, skill)} />;
      case AppMode.PRACTICE:
        return <PracticeContainer topic={topic} onBack={goToTopics} onHome={goHome} onMastery={() => navigate(AppMode.MASTERY, topic)} />;
      case AppMode.MASTERY:
        return <MasteryContainer topic={topic} onBack={goToTopics} />;
    }
  };

  return (
    <GameStateProvider>
      <Layout currentMode={mode} onNavigate={navigate}>
        <ActivityErrorBoundary key={visit}>
          <Suspense fallback={<p role="status">Loading activity…</p>}>
            {renderContent()}
          </Suspense>
        </ActivityErrorBoundary>
      </Layout>
    </GameStateProvider>
  );
}

export default App;
