import axios from '@/utils/request';

/**
 * 
 * @param params 查询条件
 */
export async function listConlog(data) {
  const res = await axios.post('/wms/servlet/server/wmslog/getlist', data,
    {headers: {
      'class':'2023',
      'method':'-2'
    }});
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}





