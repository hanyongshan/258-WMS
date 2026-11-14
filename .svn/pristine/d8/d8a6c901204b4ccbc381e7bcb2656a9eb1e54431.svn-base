import axios from '@/utils/request';

/**
 * 查询列表
 * @param params 查询条件
 */
export async function listSelection(params) {
  const res = await axios.post('/wms/servlet/server/selection/getlist', 
    params);
  if (res.data.state === 1) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 添加
 * @param data 信息
 */
export async function addSelection(data) {
  const res = await axios.post('/wms/servlet/server/selection/add', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 修改
 * @param data 信息
 */
export async function updateSelection(data) {
  const res = await axios.post('/wms/servlet/server/selection/edit', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 删除
 * @param id id
 */
export async function removeSelection(id) {
  const res = await axios.post('/wms/servlet/server/selection/del', id);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 查询列表
 * @param params 查询条件
 */
 export async function listSelectionData(params) {
  const res = await axios.post('/wms/servlet/server/selectiondata/getlist', 
    params);
  if (res.data.state === 1) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 添加
 * @param data 信息
 */
 export async function addSelectionData(data) {
  const res = await axios.post('/wms/servlet/server/selectiondata/add', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 修改
 * @param data 信息
 */
export async function updateSelectionData(data) {
  const res = await axios.post('/wms/servlet/server/selectiondata/edit', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 删除
 * @param id id
 */
export async function removeSelectionData(id) {
  const res = await axios.post('/wms/servlet/server/selectiondata/del', id);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}