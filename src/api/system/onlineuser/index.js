import axios from '@/utils/request';

/**
 * 查询当前登录的用户
 * @param params 查询条件
 */
export async function listLoginRecords(params) {
  const res = await axios.post('/wms/servlet/server/system/currlogin', params, {
    headers: {
      class: '2600',
      method: '0'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 删除在线用户
 * @param params 查询条件
 */
export async function deleteCurrentLogin(params) {
  const res = await axios.post('/wms/servlet/server/system/deletecurrlogin', params, {
    headers: {
      class: '2600',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function loginOut(params) {
  const res = await axios.post('/wms/servlet/server/system/loginOut', params, {
    headers: {
      class: '-200',
      method: '0'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
