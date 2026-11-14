import axios from '@/utils/request';

/**
 * 分页查询角色
 * @param params 查询条件
 */
export async function pageRoles(params) {
  const res = await axios.get('/wms/servlet/server/system/role/page', {
    headers: {
      class: '2021',
      method: '1230',
      json: JSON.stringify(params)
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询角色列表
 * @param params 查询条件
 */
export async function listRoles(params) {
  const res = await axios.get('/wms/servlet/server/system/role', {
    headers: {
      class: '2021',
      method: '1230',
      json: params == undefined ? '{}' : params
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加角色
 * @param data 角色信息
 */
export async function addRole(data) {
  const res = await axios.post('/wms/servlet/server/system/role', data, { headers: { class: '2021', method: '1234' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改角色
 * @param data 角色信息
 */
export async function updateRole(data) {
  const res = await axios.post('/wms/servlet/server/system/role', data, { headers: { class: '2021', method: '1235' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除角色
 * @param id 角色id
 */
export async function removeRole(id) {
  const res = await axios.post('/wms/servlet/server/system/role', { roleCode: id }, { headers: { class: '2021', method: '1236' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除角色
 * @param ids 角色id集合
 */
export async function removeRoles(data) {
  const res = await axios.post(
    '/wms/servlet/server/system/role/batch',
    {
      ids: data
    },
    { headers: { class: '2021', method: '1237' } }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取角色分配的菜单
 * @param roleId 角色id
 */
export async function listRoleMenus(roleId) {
  const res = await axios.post('/wms/servlet/server/system/role-menu', { roleId: roleId }, { headers: { class: '2021', method: '1238' } });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改角色菜单
 * @param roleId 角色id
 * @param data 菜单id集合
 */
export async function updateRoleMenus(roleId, data) {
  const res = await axios.post('/wms/servlet/server/system/role-menu', { roleId: roleId, data: data }, { headers: { class: '2021', method: '1239' } });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
