import axios from '@/utils/request';

/**
 * 查询列表
 * @param params 查询条件
 */
export async function listData(params) {
  const res = await axios.post('/wms/servlet/server/othertable/getlist', 
    params, {headers: {'class':'2022','method':'201'}});
 if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 操作 增  删  改
 * @param data 信息
 */
export async function maintainOtherTable(data) {
  const res = await axios.post('/wms/servlet/server/othertable/maintainOther', data, {headers: {'class':'2022','method':'202'}});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function maintainOtherTable2(data) {
  const res = await axios.post('/wms/servlet/server/othertable/maintainOther2', data, {headers: {'class':'2022','method':'206'}});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 同步客户信息
 * @param id id
 */
 export async function syncKhxx() {
  const res = await axios.post('/wms/servlet/server/khxx/syncKhxx', {},
  {headers: {'class':'2022','method':'203'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 同步供应商信息
 * @param id id
 */
 export async function syncGysxx() {
  const res = await axios.post('/wms/servlet/server/gysxx/syncGysxx', {},
  {headers: {'class':'2022','method':'204'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 同步供应商信息
 * @param id id
 */
 export async function syncBm() {
  const res = await axios.post('/wms/servlet/server/bm/syncBm', {},
  {headers: {'class':'2022','method':'205'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
