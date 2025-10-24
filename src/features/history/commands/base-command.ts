/**
 * 命令基类
 * 提供命令的基础实现
 */
import { nanoid } from 'nanoid';
import type { Command } from '../types';

export abstract class BaseCommand implements Command {
  public readonly id: string;
  public readonly timestamp: number;
  
  constructor() {
    this.id = nanoid();
    this.timestamp = Date.now();
  }
  
  /**
   * 执行命令（子类必须实现）
   */
  abstract execute(): void;
  
  /**
   * 撤销命令（子类必须实现）
   */
  abstract undo(): void;
  
  /**
   * 获取命令描述（子类必须实现）
   */
  abstract getDescription(): string;
  
  /**
   * 检查是否可以与另一个命令合并
   * 默认不支持合并，子类可以重写
   */
  canMergeWith(other: Command): boolean {
    return false;
  }
  
  /**
   * 与另一个命令合并
   * 默认不支持合并，子类可以重写
   */
  mergeWith(other: Command): void {
    throw new Error('This command does not support merging');
  }
}
