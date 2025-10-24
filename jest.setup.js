import '@testing-library/jest-dom'

// Mock Three.js and related modules
jest.mock('three', () => ({
  // Add mock implementations as needed
}))

jest.mock('@react-three/fiber', () => ({
  // Add mock implementations as needed
}))

jest.mock('@react-three/drei', () => ({
  // Add mock implementations as needed
}))

// Mock Web Audio API
global.AudioContext = jest.fn().mockImplementation(() => ({
  createAnalyser: jest.fn().mockReturnValue({
    frequencyBinCount: 128,
    getByteFrequencyData: jest.fn(),
    getByteTimeDomainData: jest.fn(),
  }),
  createGain: jest.fn().mockReturnValue({
    gain: { value: 1 },
  }),
  decodeAudioData: jest.fn(),
}))

// Mock Tone.js
jest.mock('tone', () => ({
  // Add mock implementations as needed
}))