import axios from '@/utils/request';

/**
 * 分页查询字典数据
 * @param params 查询条件
 */
export async function pageDictionaryData(params) {
  const res = await axios.post('/wms/servlet/server/system/dictionary-data/page', params == undefined ? '{}' : params, {
    headers: {
      class: '2021',
      method: '1270'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询字典数据列表
 * @param params 查询条件
 */
export async function listDictionaryData(params) {
  const res = await axios.post('/wms/servlet/server/system/dictionary-data', params, { headers: { class: '2021', method: '1270' } });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加字典数据
 * @param data 字典数据信息
 */
export async function addDictionaryData(data) {
  const res = await axios.post('/wms/servlet/server/system/dictionary-data', data, {
    headers: {
      class: '2021',
      method: '1271'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改字典数据
 * @param data 字典数据信息
 */
export async function updateDictionaryData(data) {
  const res = await axios.post('/wms/servlet/server/system/dictionary-data', data, {
    headers: {
      class: '2021',
      method: '1272'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除字典数据
 * @param id 字典数据id
 */
export async function removeDictionaryData(parentid, id) {
  const res = await axios.post(
    '/wms/servlet/server/system/dictionary-data/',
    { dictId: parentid, dictDataId: id },
    {
      headers: {
        class: '2021',
        method: '1273'
      }
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除字典数据
 * @param data 字典数据id集合
 */
export async function removeDictionaryDataBatch(data) {
  const res = await axios.post(
    '/wms/servlet/server/system/dictionary-data/batch',
    {
      data: data
    },
    { headers: { class: '2021', method: '1274' } }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
