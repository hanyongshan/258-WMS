import axios from '@/utils/request';

/**
 * 获取当前登录的用户信息、菜单、权限、角色
 */
export async function getUserInfo() {
  const res = await axios.get('/wms/servlet/server/auth/user', {
    headers: { class: '2021', method: '204' }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改当前登录的用户密码
 * @param data
 */
export async function updatePassword(data) {
  const res = await axios.post('/wms/servlet/server/auth/password', data, {
    headers: { class: '2021', method: '2006' }
  });
  if (res.data.code === 0) {
    return res.data.message ?? '修改成功';
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询未读通知
 */
export async function getUnreadNotice() {
  return {
    notice: [],
    letter: [],
    todo: []
  };
}
