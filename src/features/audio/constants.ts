/**
 * 音频分析器配置常量
 */

export const AUDIO_CONFIG = {
  /**
   * 频谱分析器配置
   */
  SPECTRUM: {
    /** FFT 大小 */
    FFT_SIZE: 256,
    /** 频谱条宽度乘数 */
    BAR_WIDTH_MULTIPLIER: 2.5,
    /** 背景颜色 */
    BACKGROUND_COLOR: 'rgb(20, 20, 30)',
    /** 颜色渐变参数 */
    COLOR: {
      RED_OFFSET: 25,
      GREEN_MULTIPLIER: 250,
      BLUE_VALUE: 50,
    },
  },
  
  /**
   * 波形分析器配置
   */
  WAVEFORM: {
    /** FFT 大小 */
    FFT_SIZE: 1024,
    /** 线条宽度 */
    LINE_WIDTH: 2,
    /** 线条颜色 */
    LINE_COLOR: 'rgb(100, 200, 100)',
    /** 背景颜色 */
    BACKGROUND_COLOR: 'rgb(20, 20, 30)',
  },
} as const;

/**
 * 音频分析器默认尺寸
 */
export const DEFAULT_DIMENSIONS = {
  WIDTH: 300,
  HEIGHT: 150,
} as const;
