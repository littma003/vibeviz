/**
 * 功能监控工具
 * 用于跟踪新功能的性能和错误
 */
export interface FeatureMetrics {
  featureName: string;
  loadTime: number;
  errorCount: number;
  lastError?: Error;
  isEnabled: boolean;
}

class FeatureMonitor {
  private metrics: Map<string, FeatureMetrics> = new Map();
  
  /**
   * 开始监控功能
   */
  startMonitoring(featureName: string): () => void {
    const startTime = performance.now();
    
    // 初始化或获取现有指标
    let metrics = this.metrics.get(featureName);
    if (!metrics) {
      metrics = {
        featureName,
        loadTime: 0,
        errorCount: 0,
        isEnabled: true,
      };
      this.metrics.set(featureName, metrics);
    }
    
    // 返回结束监控的函数
    return () => {
      const endTime = performance.now();
      metrics.loadTime = endTime - startTime;
      this.metrics.set(featureName, metrics);
    };
  }
  
  /**
   * 记录错误
   */
  recordError(featureName: string, error: Error): void {
    const metrics = this.metrics.get(featureName);
    if (metrics) {
      metrics.errorCount += 1;
      metrics.lastError = error;
      this.metrics.set(featureName, metrics);
    }
  }
  
  /**
   * 获取所有指标
   */
  getAllMetrics(): FeatureMetrics[] {
    return Array.from(this.metrics.values());
  }
  
  /**
   * 获取特定功能的指标
   */
  getMetrics(featureName: string): FeatureMetrics | undefined {
    return this.metrics.get(featureName);
  }
}

// 导出单例实例
export const featureMonitor = new FeatureMonitor();
   */