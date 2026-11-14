import axios from '@/utils/request';

/**
 * 查询集合
 * @param params 查询条件
 */
export async function  getThreadsStatus(data) {
  const res = await axios.post('/wms/servlet/server/threadsstatus/getThreadsStatus', data,
    {headers: {
      'class':'2024',
      'method':'-5'
    }});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}





