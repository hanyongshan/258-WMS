import axios from '@/utils/request';
/**
 * 安装库位
 * @param data
 */
 export async function addStockAll(data) {
  const res = await axios.post('/wms/servlet/server/ckxx/addStockall', data,
  {headers: {'class':'2022','method':'120'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 添加
 * @param data 信息
 */
 export async function addStocksingle(data) {
  const res = await axios.post('/wms/servlet/server/stocksingle/add', data,
  {headers: {'class':'2022','method':'121'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 添加
 * @param data 信息
 */
 export async function addStockline(data) {
  const res = await axios.post('/wms/servlet/server/stockline/add', data,
  {headers: {'class':'2022','method':'122'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 添加
 * @param data 信息
 */
 export async function addStocklayer(data) {
  const res = await axios.post('/wms/servlet/server/stocklayer/add', data,
  {headers: {'class':'2022','method':'123'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 添加
 * @param data 信息
 */
 export async function addStockcolumn(data) {
  const res = await axios.post('/wms/servlet/server/stockcolumn/add', data,
  {headers: {'class':'2022','method':'124'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 添加
 * @param data 信息
 */
 export async function addStockfq(data) {
  const res = await axios.post('/wms/servlet/server/stockfq/add', data,
  {headers: {'class':'2022','method':'107'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}