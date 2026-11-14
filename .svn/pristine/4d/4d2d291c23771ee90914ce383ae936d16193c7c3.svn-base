import axios from '@/utils/request';

/**
 * 查询列表
 * @param params 查询条件
 */
export async function listAssets(params) {
  const res = await axios.post('/wms/servlet/server/assets/getlist', 
    params);
  if (res.data.state === 1) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 添加
 * @param data 信息
 */
export async function addAssets(data) {
  const res = await axios.post('/wms/servlet/server/assets/add', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 修改
 * @param data 信息
 */
export async function updateAssets(data) {
  const res = await axios.post('/wms/servlet/server/assets/edit', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 删除
 * @param id id
 */
export async function removeAssets(id) {
  const res = await axios.post('/wms/servlet/server/assets/del', id);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}
