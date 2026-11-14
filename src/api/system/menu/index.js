import axios from '@/utils/request';

/**
 * 查询菜单列表
 * @param params 查询条件
 */
export async function listMenus(params) {
  const res = await axios.post('/wms/servlet/server/system/querymenu', params, {
    headers: { class: '2021', method: '10001' }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加菜单
 * @param data 菜单信息
 */
export async function addMenu(data) {
  const res = await axios.post('/wms/servlet/server/system/menu', data, { headers: { class: '2021', method: '1244' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改菜单
 * @param data 菜单信息
 */
export async function updateMenu(data) {
  const res = await axios.post('/wms/servlet/server/system/menu', data, { headers: { class: '2021', method: '1243' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除菜单
 * @param id 菜单id
 */
export async function removeMenu(id) {
  const res = await axios.post('/wms/servlet/server/system/menu', { menuId: id }, { headers: { class: '2021', method: '1245' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
