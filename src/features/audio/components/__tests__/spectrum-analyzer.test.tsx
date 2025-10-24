/**
 * 频谱分析器组件测试
 */
import { render, screen } from '@testing-library/react';
import { SpectrumAnalyzer } from '../spectrum-analyzer';

// Mock feature flags
jest.mock('@/config/feature-flags', () => ({
  isFeatureEnabled: jest.fn(() => true),
}));

// Mock audio hooks
jest.mock('../../hooks/use-audio-clip', () => ({
  useAudioClip: jest.fn(() => ({
    audioClip: null,
  })),
}));

describe('SpectrumAnalyzer', () => {
  it('renders without crashing', () => {
    render(<SpectrumAnalyzer />);
  });
  
  it('does not render when feature flag is disabled', () => {
    const { isFeatureEnabled } = require('@/config/feature-flags');
    isFeatureEnabled.mockReturnValue(false);
    
    const { container } = render(<SpectrumAnalyzer />);
    expect(container.firstChild).toBeNull();
  });
  
  it('shows initialization message when not initialized', () => {
    render(<SpectrumAnalyzer />);
    expect(screen.getByText('初始化频谱分析器...')).toBeInTheDocument();
  });
});