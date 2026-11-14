import axios from '@/utils/request';
import { setToken } from '@/utils/token-util';

/**
 * 登录
 */
export async function login(data) {
  data.tenantId = 1; // 租户id
  const res = await axios.post('/wms/servlet/server/login', data, {
    headers: {
      class: '-100',
      method: '0',
      user: data.username ? data.username : ''
    }
  });
  if (res.data.code === 0) {
    setToken(res.data.data.access_token, data.remember);
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取验证码
 */
export async function getCaptcha() {
  const res = await axios.get('/wms/servlet/server/captcha', { headers: { class: '-300', method: '0' } });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
