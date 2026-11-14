import axios from '@/utils/request';

/**
 * 分页查询机构
 * @param params 查询条件
 */
export async function pageOrganizations(params) {
  const res = await axios.get('/wms/servlet/server/system/organization/page', {
    headers: {
      class: '2021',
      method: '1207',
      json: JSON.stringify(params)
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询机构列表
 * @param params 查询条件
 */
export async function listOrganizations(params) {
  const res = await axios.get('/wms/servlet/server/system/organization/search', {
    headers: {
      class: '2021',
      method: '1207',
      json: JSON.stringify(params)
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加机构
 * @param data 机构信息
 */
export async function addOrganization(data) {
  const res = await axios.post('/wms/servlet/server/system/organization', data, {
    headers: {
      class: '2021',
      method: '1208'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改机构
 * @param data 机构信息
 */
export async function updateOrganization(data) {
  const res = await axios.post('/wms/servlet/server/system/organization', data, {
    headers: {
      class: '2021',
      method: '1209'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除机构
 * @param id 机构id
 */
export async function removeOrganization(id) {
  const res = await axios.post(
    '/wms/servlet/server/system/organization/',
    { organizationId: id },
    {
      headers: {
        class: '2021',
        method: '1210'
      }
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
