/**
 * 资源压缩工具
 * 用于优化导出文件大小
 */

/**
 * 压缩图像为 WebP 格式
 * @param blob - 原始图像 Blob
 * @param quality - 压缩质量 (0-1)，默认 0.8
 * @returns 压缩后的 WebP Blob
 */
export async function compressImage(
  blob: Blob,
  quality: number = 0.8
): Promise<Blob> {
  try {
    // 创建 ImageBitmap
    const imageBitmap = await createImageBitmap(blob);
    
    // 创建 OffscreenCanvas
    const canvas = new OffscreenCanvas(imageBitmap.width, imageBitmap.height);
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('无法获取 Canvas 上下文');
    }
    
    // 绘制图像
    ctx.drawImage(imageBitmap, 0, 0);
    
    // 转换为 WebP 格式
    const webpBlob = await canvas.convertToBlob({
      type: 'image/webp',
      quality: quality,
    });
    
    // 如果压缩后更大，返回原始 Blob
    if (webpBlob.size >= blob.size) {
      console.log('压缩后文件更大，使用原始文件');
      return blob;
    }
    
    const compressionRatio = ((1 - webpBlob.size / blob.size) * 100).toFixed(1);
    console.log(`图像压缩成功: ${(blob.size / 1024).toFixed(1)}KB → ${(webpBlob.size / 1024).toFixed(1)}KB (节省 ${compressionRatio}%)`);
    
    return webpBlob;
  } catch (error) {
    console.error('图像压缩失败:', error);
    // 如果压缩失败，返回原始 Blob
    return blob;
  }
}

/**
 * 压缩 Canvas 截图
 * @param canvas - Canvas 元素
 * @param quality - 压缩质量 (0-1)，默认 0.8
 * @returns 压缩后的 WebP Blob
 */
export async function compressCanvasScreenshot(
  canvas: HTMLCanvasElement,
  quality: number = 0.8
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('无法生成 Canvas Blob'));
        }
      },
      'image/webp',
      quality
    );
  });
}

/**
 * 获取文件扩展名
 */
export function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
}

/**
 * 检查是否为图像文件
 */
export function isImageFile(filename: string): boolean {
  const imageExtensions = ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp'];
  const ext = getFileExtension(filename);
  return imageExtensions.includes(ext);
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

/**
 * 计算压缩率
 */
export function calculateCompressionRatio(
  originalSize: number,
  compressedSize: number
): string {
  if (originalSize === 0) return '0%';
  const ratio = ((1 - compressedSize / originalSize) * 100).toFixed(1);
  return `${ratio}%`;
}
