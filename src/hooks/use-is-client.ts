/**
 * 检查是否在客户端环境
 * 用于避免 SSR 水合不匹配
 * 
 * @returns {boolean} 如果在客户端环境返回 true，否则返回 false
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const isClient = useIsClient();
 *   
 *   if (!isClient) {
 *     return null; // 或返回服务端渲染的占位符
 *   }
 *   
 *   return <ClientOnlyComponent />;
 * }
 * ```
 */
import { useEffect, useState } from 'react';

export function useIsClient(): boolean {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return isClient;
}
