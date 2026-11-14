import axios from '@/utils/request';

/**
 * 查询仓库代码
 * @param data 查询条件
 */

export async function listCkDmMc(data) {
  const res = await axios.post('/wms/servlet/server/dmmc/getlist',
    data,
    {
      headers: {
        'class': '2022',
        'method': '101'
      }
    }
  );
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询库位信息状态
 * @param data 查询条件
 */

export async function listKwxxZt(data) {
  const res = await axios.post('/wms/servlet/server/kwxxzt/getlist',
    data,
    {
      headers: {
        'class': '2022',
        'method': '10'
      }
    }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 库位上锁按钮功能
 * @param id 
 */
export async function lockKwZt(data) {
  const res = await axios.post('/wms/servlet/server/kwzt/up', data,
    {
      headers: {
        'class': '2022',
        'method': '11'
      }
    });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查看单个库位的详细信息
 * @param 库位编号 
 */
export async function listKwxxKc(data) {
  const res = await axios.post('/wms/servlet/server/kwzt/kwxx', data
    , {
      headers: {
        'class': '2022',
        'method': '102'
      }
    });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}