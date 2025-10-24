/**
 * 功能调试仪表板内容
 * 用于查看新功能的状态和性能指标
 */
'use client';

import { useState, useEffect } from 'react';
import { featureMonitor, FeatureMetrics } from '@/lib/feature-monitor';
import { isFeatureEnabled } from '@/config/feature-flags';

export function FeatureDashboardContent() {
  const [metrics, setMetrics] = useState<FeatureMetrics[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  useEffect(() => {
    // 只在开发环境显示
    if (!isClient || process.env.NODE_ENV !== 'development') return;
    
    const updateMetrics = () => {
      setMetrics(featureMonitor.getAllMetrics());
    };
    
    const interval = setInterval(updateMetrics, 1000);
    updateMetrics();
    
    return () => clearInterval(interval);
  }, [isClient]);
  
  if (!isClient || process.env.NODE_ENV !== 'development' || !isVisible) {
    return (
      <button 
        onClick={() => setIsVisible(true)}
        style={{
          position: 'fixed',
          bottom: 10,
          right: 10,
          zIndex: 9999,
          backgroundColor: '#333',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          padding: '4px 8px',
          fontSize: '12px',
          cursor: 'pointer'
        }}
      >
        调试
      </button>
    );
  }
  
  return (
    <div 
      style={{
        position: 'fixed',
        bottom: 10,
        right: 10,
        width: '300px',
        maxHeight: '400px',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        borderRadius: '4px',
        padding: '10px',
        zIndex: 9999,
        overflow: 'auto',
        fontSize: '12px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h3 style={{ margin: 0 }}>功能调试面板</h3>
        <button 
          onClick={() => setIsVisible(false)}
          style={{
            backgroundColor: 'transparent',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          ✕
        </button>
      </div>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #555' }}>
            <th style={{ textAlign: 'left', padding: '4px' }}>功能</th>
            <th style={{ textAlign: 'center', padding: '4px' }}>状态</th>
            <th style={{ textAlign: 'right', padding: '4px' }}>加载时间</th>
            <th style={{ textAlign: 'right', padding: '4px' }}>错误</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr key={metric.featureName} style={{ borderBottom: '1px solid #333' }}>
              <td style={{ padding: '4px' }}>{metric.featureName}</td>
              <td style={{ textAlign: 'center', padding: '4px' }}>
                {isFeatureEnabled(metric.featureName as any) ? '✓' : '✗'}
              </td>
              <td style={{ textAlign: 'right', padding: '4px' }}>
                {metric.loadTime.toFixed(2)}ms
              </td>
              <td style={{ textAlign: 'right', padding: '4px' }}>
                {metric.errorCount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div style={{ marginTop: '10px' }}>
        <button
          onClick={() => {
            metrics.forEach(metric => {
              if (metric.errorCount > 0) {
                featureMonitor.enableFeature(metric.featureName);
              }
            });
          }}
          style={{
            backgroundColor: '#444',
            color: 'white',
            border: 'none',
            borderRadius: '2px',
            padding: '4px 8px',
            marginRight: '5px',
            cursor: 'pointer'
          }}
        >
          重试失败功能
        </button>
      </div>
    </div>
  );
}