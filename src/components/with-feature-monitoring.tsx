/**
 * 功能监控高阶组件
 * 用于包装新功能组件以监控性能和错误
 */
import { useEffect, useRef } from 'react';
import { featureMonitor } from '@/lib/feature-monitor';

interface WithFeatureMonitoringProps {
  featureName: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function WithFeatureMonitoring({ 
  featureName, 
  children, 
  fallback = null 
}: WithFeatureMonitoringProps) {
  const errorBoundaryRef = useRef<{ error?: Error }>({});
  
  useEffect(() => {
    const endMonitoring = featureMonitor.startMonitoring(featureName);
    
    return () => {
      endMonitoring();
    };
  }, [featureName]);
  
  useEffect(() => {
    if (errorBoundaryRef.current.error) {
      featureMonitor.recordError(featureName, errorBoundaryRef.current.error);
    }
  }, [featureName]);
  
  try {
    return <>{children}</>;
  } catch (error) {
    errorBoundaryRef.current.error = error as Error;
    featureMonitor.recordError(featureName, error as Error);
    featureMonitor.disableFeature(featureName);
    
    return <>{fallback}</>;
  }
}