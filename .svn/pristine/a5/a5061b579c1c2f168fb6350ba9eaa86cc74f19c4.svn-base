import axios from '@/utils/request';

/**
 * 查询列表
 * @param params 查询条件
 */
export async function listDepartment(params) {
  const res = await axios.post('/wms/servlet/server/department/getlist', 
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
export async function addDepartment(data) {
  const res = await axios.post('/wms/servlet/server/department/add', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 修改
 * @param data 信息
 */
export async function updateDepartment(data) {
  const res = await axios.post('/wms/servlet/server/department/edit', data);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}

/**
 * 删除
 * @param id id
 */
export async function removeDepartment(menuId) {
  const res = await axios.post('/wms/servlet/server/department/del', menuId);
  if (res.data.state === 1) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.msg));
}



