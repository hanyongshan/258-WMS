import axios from '@/utils/request';

/**
 * 盘点单主表
 * @param params 查询条件
 */
export async function listOperate(data) {
  const res = await axios.post('/wms/servlet/server/operate/getlist', data, {
    headers: {
      class: '2300',
      method: '1'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 盘点单明细表
 * @param params 查询条件
 */
export async function listOperatedata(data) {
  const res = await axios.post('/wms/servlet/server/operatedata/getlist', data, {
    headers: {
      class: '2300',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 记录盘点结果
 * @param params 查询条件
 */
export async function updateOperatedata(data) {
  const res = await axios.post('/wms/servlet/server/operatedata/dictdata', data, {
    headers: {
      class: '2300',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 增加盘点单
 * @param params 查询条件
 */
export async function addOperate(data) {
  const res = await axios.post('/wms/servlet/server/operate/add', data, {
    headers: {
      class: '2300',
      method: '6'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 盘点库存条件
 * @param params 查询条件
 */
export async function listOperatekc(data) {
  const res = await axios.post('/wms/servlet/server/operatekc/getlist', data, {
    headers: {
      class: '2300',
      method: '5'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 盘点单删除
 * @param params 查询条件
 */
export async function operateRemove(data) {
  const res = await axios.post('/wms/servlet/server/operate/del', data, {
    headers: {
      class: '2300',
      method: '7'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 盘点单审核
 * @param params 查询条件
 */
export async function operateFinish(data) {
  const res = await axios.post('/wms/servlet/server/operate/finish', data, {
    headers: {
      class: '2300',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 盘点下发任务
 * @param params 查询条件
 */
export async function putins(data) {
  const res = await axios.post('/wms/servlet/server/operatedata/putins', data, {
    headers: {
      class: '2300',
      method: '4'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}
