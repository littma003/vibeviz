/**
 * 错误处理工具函数
 */

/**
 * 处理音频相关错误
 * @param error - 错误对象
 * @param context - 错误上下文（组件名或功能名）
 */
export function handleAudioError(error: unknown, context: string): void {
  console.error(`[${context}] 错误:`, error);
  
  // 可以在这里添加错误上报逻辑
  // 例如：Sentry, LogRocket 等
  // reportError(error, { context, timestamp: Date.now() });
}

/**
 * 安全地断开音频节点连接
 * @param node - 要断开的音频节点
 * @param nodeName - 节点名称（用于日志）
 */
export function safeDisconnect(node: AudioNode | null | undefined, nodeName: string): void {
  if (!node) return;
  
  try {
    node.disconnect();
  } catch (e) {
    console.warn(`断开 ${nodeName} 连接时出错:`, e);
  }
}

/**
 * 安全地关闭音频上下文
 * @param context - 要关闭的音频上下文
 */
export function safeCloseAudioContext(context: AudioContext | null | undefined): void {
  if (!context || context.state === 'closed') return;
  
  try {
    context.close();
  } catch (e) {
    console.warn('关闭音频上下文时出错:', e);
  }
}
