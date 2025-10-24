/**
 * 功能调试仪表板
 * 用于查看新功能的状态和性能指标
 */
'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// 使用动态导入确保组件只在客户端渲染
const FeatureDashboardContent = dynamic(() => import('./feature-dashboard-content'), {
  ssr: false,
  loading: () => null,
});

export function FeatureDashboard() {
  return <FeatureDashboardContent />;
}