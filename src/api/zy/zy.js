import axios from '@/utils/request';

/**
 * 获取总数据
 * @param
 */
export async function infoAllBufferApi(data) {
  const res = await axios.post('/wms/servlet/server/tray/infoAllBufferApi', data, {
    headers: {
      class: '2022',
      method: '208'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取出入库数据
 * @param
 */
export async function SelectData(data) {
  const res = await axios.post('/wms/servlet/server/tray/SelectData', data, {
    headers: {
      class: '2022',
      method: '209'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取库位状态
 * @param
 */
export async function SelectinitData(data) {
  const res = await axios.post('/wms/servlet/server/tray/SelectinitData', data, {
    headers: {
      class: '2022',
      method: '210'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}
