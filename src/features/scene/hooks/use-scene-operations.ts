/**
 * 场景操作 Hook（集成撤销/重做）
 * 提供带有撤销/重做支持的场景操作函数
 */
import { useSetAtom, useAtomValue } from 'jotai';
import { useCallback } from 'react';
import {
  useCommandManager,
  CreateObjectCommand,
  DeleteObjectCommand,
  PropertyChangeCommand,
} from '@/features/history';
import {
  addObjectAtom,
  removeObjectAtom,
  updateObjectAtom,
  sceneObjectsAtom,
} from '../state';
import type { SceneObject } from '../types';

/**
 * 使用带撤销/重做支持的场景操作
 */
export function useSceneOperations() {
  const { execute } = useCommandManager();
  const addObjectDirect = useSetAtom(addObjectAtom);
  const removeObjectDirect = useSetAtom(removeObjectAtom);
  const updateObjectDirect = useSetAtom(updateObjectAtom);
  const sceneObjects = useAtomValue(sceneObjectsAtom);
  
  /**
   * 创建对象（支持撤销）
   */
  const createObject = useCallback((object: SceneObject) => {
    const command = new CreateObjectCommand(
      object,
      addObjectDirect,
      removeObjectDirect
    );
    execute(command);
  }, [execute, addObjectDirect, removeObjectDirect]);
  
  /**
   * 删除对象（支持撤销）
   */
  const deleteObject = useCallback((objectId: string) => {
    const object = sceneObjects.find(obj => obj.id === objectId);
    if (!object) {
      console.warn(`Object with id ${objectId} not found`);
      return;
    }
    
    const command = new DeleteObjectCommand(
      object,
      addObjectDirect,
      removeObjectDirect
    );
    execute(command);
  }, [execute, sceneObjects, addObjectDirect, removeObjectDirect]);
  
  /**
   * 更新对象属性（支持撤销）
   */
  const updateObjectProperty = useCallback((
    objectId: string,
    propertyPath: string,
    newValue: any
  ) => {
    const object = sceneObjects.find(obj => obj.id === objectId);
    if (!object) {
      console.warn(`Object with id ${objectId} not found`);
      return;
    }
    
    // 获取旧值
    const keys = propertyPath.split('.');
    let oldValue: any = object;
    for (const key of keys) {
      oldValue = oldValue?.[key];
    }
    
    // 创建命令
    const command = new PropertyChangeCommand(
      object,
      propertyPath,
      oldValue,
      newValue,
      object.name
    );
    
    // 执行命令（会自动调用 updateObjectDirect）
    command.execute = () => {
      // 构建更新对象
      const updates: any = {};
      let current = updates;
      const pathKeys = propertyPath.split('.');
      
      for (let i = 0; i < pathKeys.length - 1; i++) {
        current[pathKeys[i]] = {};
        current = current[pathKeys[i]];
      }
      current[pathKeys[pathKeys.length - 1]] = newValue;
      
      updateObjectDirect(objectId, updates);
    };
    
    execute(command);
  }, [execute, sceneObjects, updateObjectDirect]);
  
  /**
   * 直接添加对象（不支持撤销）
   * 用于批量操作或特殊情况
   */
  const addObjectDirect_ = useCallback((object: SceneObject) => {
    addObjectDirect(object);
  }, [addObjectDirect]);
  
  /**
   * 直接删除对象（不支持撤销）
   * 用于批量操作或特殊情况
   */
  const removeObjectDirect_ = useCallback((objectId: string) => {
    removeObjectDirect(objectId);
  }, [removeObjectDirect]);
  
  /**
   * 直接更新对象（不支持撤销）
   * 用于批量操作或特殊情况
   */
  const updateObjectDirect_ = useCallback((
    objectId: string,
    updates: Partial<SceneObject>
  ) => {
    updateObjectDirect(objectId, updates);
  }, [updateObjectDirect]);
  
  return {
    // 带撤销/重做支持的操作
    createObject,
    deleteObject,
    updateObjectProperty,
    
    // 直接操作（不支持撤销/重做）
    addObjectDirect: addObjectDirect_,
    removeObjectDirect: removeObjectDirect_,
    updateObjectDirect: updateObjectDirect_,
  };
}
