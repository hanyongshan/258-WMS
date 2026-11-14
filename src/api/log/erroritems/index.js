import axios from '@/utils/request';

/**
 * 查询集合
 * @param params 查询条件
 */
export async function getErrorItems() {
  const res = await axios.post(
    '/wms/servlet/server/errorItems/getErrorItems',
    {},
    {
      headers: {
        class: '2025',
        method: '1'
      }
    }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function deleteErrorItem(data) {
  const res = await axios.post('/wms/servlet/server/errorItems/deleteErrorItem', data, {
    headers: {
      class: '2025',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
