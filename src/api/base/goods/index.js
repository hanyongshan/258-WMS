import axios from '@/utils/request';

/**
 * 查询列表
 * @param params 查询条件
 */
export async function listGoodsbase(params) {
  const res = await axios.post('/wms/servlet/server/cpxx/getlist', 
    params, {headers: {'class':'2022','method':'2'}});
 if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加
 * @param data 信息
 */
export async function addGoodsbase(data) {
  const res = await axios.post('/wms/servlet/server/goodsbase/add', data, {headers: {'class':'2022','method':'5'}});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改
 * @param data 信息
 */
export async function updateGoodsbase(data) {
  const res = await axios.post('/wms/servlet/server/goodsbase/edit', data, {headers: {'class':'2022','method':'6'}});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除
 * @param id id
 */
export async function removeGoodsbase(menuId) {
  const res = await axios.post('/wms/servlet/server/goodsbase/del', menuId, {headers: {'class':'2022','method':'7'}});
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 从EXCEL 导入
 * @param id id
 */
 export async function importFromExcel(data) {
  const res = await axios.post('/wms/servlet/server/goodsbase/importFromExcel', data,
  {headers: {'class':'2022','method':'103'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 同步产品信息
 * @param id id
 */
 export async function syncCpxx() {
  const res = await axios.post('/wms/servlet/server/goodsbase/syncCpxx', {},
  {headers: {'class':'2022','method':'104'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改产品编号
 * @param id id
 */
 export async function updateCpbh(data) {
  const res = await axios.post('/wms/servlet/server/goodsbase/updateCpbh', data,
  {headers: {'class':'2022','method':'105'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改物料档案字段后同步更新
 * @param id id
 */
 export async function cascadeUpdateByCode(data) {
  const res = await axios.post('/wms/servlet/server/goodsbase/cascadeUpdateByCode', data,
  {headers: {'class':'2022','method':'106'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 批量修改分区属性
 * @param id id
 */
export async function updateFqsxBatch(data) {
  const res = await axios.post('/wms/servlet/server/goodsbase/updateFqsxBatch', data,
  {headers: {'class':'2022','method':'1070'}}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
