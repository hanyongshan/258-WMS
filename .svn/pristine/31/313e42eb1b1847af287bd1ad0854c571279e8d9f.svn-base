import axios from '@/utils/request';

/**
 * 查询列表
 * @param params 查询条件
 */
export async function listSupplier(params) {
  const res = await axios.post('/wms/servlet/server/supplier/getlist', 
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
export async function addSupplier(data) {
  const res = await axios.post('/wms/servlet/server/supplier/add', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 修改
 * @param data 信息
 */
export async function updateSupplier(data) {
  const res = await axios.post('/wms/servlet/server/supplier/edit', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 删除
 * @param id id
 */
export async function removeSupplier(id) {
  const res = await axios.post('/wms/servlet/server/supplier/del', id);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}
