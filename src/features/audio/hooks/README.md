# Audio Hooks 说明

## use-waveform-analyzer.ts

**位置**: `src/features/audio/hooks/use-waveform-analyzer.ts`

**用途**: 用于音频UI组件的波形分析

**特点**:
- 使用 Tone.js 的 Waveform 分析器
- 返回 Tone.Waveform 实例
- 适用于简单的波形可视化
- 自动管理音频播放器连接

**使用场景**:
- WaveformAnalyzer 组件
- 简单的音频可视化UI
- 不需要导出功能的场景

**示例**:
```typescript
const waveform = useWaveformAnalyzer(1024);
const values = waveform?.getValue();
```

---

## Canvas Waveform Analyzer

**位置**: `src/features/canvas/hooks/use-waveform-analyzer.ts`

**用途**: 用于3D场景中的音频反应渲染

**特点**:
- 使用 Tone.js 的 Analyser (FFT)
- 支持导出模式（使用预分析的音频数据）
- 返回预分配的 Float32Array 缓冲区
- 提供 getFrequencyData 回调函数
- 优化了性能，避免重复分配内存

**使用场景**:
- WaveformLinesRenderer 组件
- WaveformInstancerRenderer 组件
- 需要高性能音频反应的3D对象
- 视频导出功能

**示例**:
```typescript
const { getFrequencyData, smoothedValues } = useWaveformAnalyzer(128);
const data = getFrequencyData();
```

---

## 为什么需要两个不同的 Hook？

### 1. 不同的使用场景
- **Audio Hook**: UI层面的简单可视化
- **Canvas Hook**: 3D渲染层面的高性能音频反应

### 2. 不同的性能要求
- **Audio Hook**: 较低频率更新，简单的波形显示
- **Canvas Hook**: 每帧更新，需要优化的内存管理

### 3. 不同的功能需求
- **Audio Hook**: 只需要实时播放
- **Canvas Hook**: 需要支持导出模式，使用预分析的音频数据

### 4. 不同的数据格式
- **Audio Hook**: 返回 Tone.Waveform 对象
- **Canvas Hook**: 返回 Float32Array 和回调函数

---

## 最佳实践

### 使用 Audio Hook 当：
- ✅ 创建音频UI组件
- ✅ 需要简单的波形显示
- ✅ 不需要高性能优化
- ✅ 不需要导出功能

### 使用 Canvas Hook 当：
- ✅ 创建3D音频反应对象
- ✅ 需要每帧更新
- ✅ 需要支持视频导出
- ✅ 需要优化的内存管理

---

## 未来改进建议

1. **统一接口**: 考虑创建一个统一的接口，两个hook都实现这个接口
2. **类型定义**: 添加更详细的TypeScript类型定义
3. **文档**: 在代码中添加更多的JSDoc注释
4. **测试**: 为两个hook添加单元测试
