/**
 * 场景对象操作命令
 * 用于撤销/重做场景对象的创建和删除
 */
import type { SceneObject } from '@/features/scene/types';
import { BaseCommand } from './base-command';

/**
 * 创建场景对象命令
 */
export class CreateObjectCommand extends BaseCommand {
  private object: SceneObject;
  private addObjectFn: (obj: SceneObject) => void;
  private removeObjectFn: (id: string) => void;
  
  constructor(
    object: SceneObject,
    addObjectFn: (obj: SceneObject) => void,
    removeObjectFn: (id: string) => void
  ) {
    super();
    this.object = object;
    this.addObjectFn = addObjectFn;
    this.removeObjectFn = removeObjectFn;
  }
  
  execute(): void {
    this.addObjectFn(this.object);
  }
  
  undo(): void {
    this.removeObjectFn(this.object.id);
  }
  
  getDescription(): string {
    return `创建对象: ${this.object.name}`;
  }
}

/**
 * 删除场景对象命令
 */
export class DeleteObjectCommand extends BaseCommand {
  private object: SceneObject;
  private addObjectFn: (obj: SceneObject) => void;
  private removeObjectFn: (id: string) => void;
  
  constructor(
    object: SceneObject,
    addObjectFn: (obj: SceneObject) => void,
    removeObjectFn: (id: string) => void
  ) {
    super();
    this.object = object;
    this.addObjectFn = addObjectFn;
    this.removeObjectFn = removeObjectFn;
  }
  
  execute(): void {
    this.removeObjectFn(this.object.id);
  }
  
  undo(): void {
    this.addObjectFn(this.object);
  }
  
  getDescription(): string {
    return `删除对象: ${this.object.name}`;
  }
}

/**
 * 批量操作命令
 * 将多个命令组合成一个命令
 */
export class BatchCommand extends BaseCommand {
  private commands: BaseCommand[];
  private description: string;
  
  constructor(commands: BaseCommand[], description: string) {
    super();
    this.commands = commands;
    this.description = description;
  }
  
  execute(): void {
    for (const command of this.commands) {
      command.execute();
    }
  }
  
  undo(): void {
    // 反向撤销
    for (let i = this.commands.length - 1; i >= 0; i--) {
      this.commands[i].undo();
    }
  }
  
  getDescription(): string {
    return this.description;
  }
}
