import axios from '@/utils/request';

/**
 * 查询集合
 * @param params 查询条件
 */
export async function updateIFSTOWMS(data) {
  const res = await axios.post('/wms/servlet/server/updateifstowms/restifstowms', data,
    {headers: {
      'class':'2025',
      'method':'3'
    }});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function errorMessage(data) {
  const res = await request.post('/wms/servlet/server/cpckd/errorMessage', 
  data,{headers: {
      'class':'2025',
      'method':'10'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}





