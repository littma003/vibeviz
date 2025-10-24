/**
 * 属性修改命令
 * 用于撤销/重做对象属性的修改
 */
import { BaseCommand } from './base-command';

/**
 * 属性修改命令
 * 记录对象属性的修改，支持撤销和重做
 */
export class PropertyChangeCommand<T = any> extends BaseCommand {
  private target: any;
  private propertyPath: string;
  private oldValue: T;
  private newValue: T;
  private objectName: string;
  
  constructor(
    target: any,
    propertyPath: string,
    oldValue: T,
    newValue: T,
    objectName?: string
  ) {
    super();
    this.target = target;
    this.propertyPath = propertyPath;
    this.oldValue = oldValue;
    this.newValue = newValue;
    this.objectName = objectName || 'Object';
  }
  
  execute(): void {
    this.setProperty(this.newValue);
  }
  
  undo(): void {
    this.setProperty(this.oldValue);
  }
  
  getDescription(): string {
    return `修改 ${this.objectName} 的 ${this.propertyPath}`;
  }
  
  /**
   * 设置属性值（支持嵌套属性路径）
   */
  private setProperty(value: T): void {
    const keys = this.propertyPath.split('.');
    let obj = this.target;
    
    // 遍历到倒数第二个键
    for (let i = 0; i < keys.length - 1; i++) {
      obj = obj[keys[i]];
      if (!obj) {
        console.warn(`无法设置属性 ${this.propertyPath}：路径不存在`);
        return;
      }
    }
    
    // 设置最后一个键的值
    const lastKey = keys[keys.length - 1];
    obj[lastKey] = value;
  }
  
  /**
   * 检查是否可以与另一个命令合并
   * 如果是同一个对象的同一个属性，且时间间隔很短，则可以合并
   */
  canMergeWith(other: PropertyChangeCommand): boolean {
    if (!(other instanceof PropertyChangeCommand)) {
      return false;
    }
    
    return (
      this.target === other.target &&
      this.propertyPath === other.propertyPath &&
      other.timestamp - this.timestamp < 1000 // 1秒内的修改可以合并
    );
  }
  
  /**
   * 与另一个命令合并
   * 保留第一个命令的 oldValue 和最后一个命令的 newValue
   */
  mergeWith(other: PropertyChangeCommand): void {
    if (!this.canMergeWith(other)) {
      throw new Error('Cannot merge these commands');
    }
    
    this.newValue = other.newValue;
  }
}
