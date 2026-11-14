import axios from '@/utils/request';



export async function postService(data) {
  const res = await axios.post('/wms/servlet/server/server/post', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
/**
 * 查询入库单
 * @param params 查询条件
 */
export async function listRkd(data) {
  
  const res = await axios.post('/wms/servlet/server/indict/getlist', data);
  if (res.data.code === '203') {
    //return res.data.data;
    return {
      list: res.data.data,
      count: res.data.count
    };
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加入库单
 * @param data 
 */
export async function addRkd(data) {
  const res = await axios.post('/wms/servlet/server/in/add', data);
  //if (res.data.code === '201') 
  if (res.data.code === 0) 
  {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改入库单
 * @param data 
 */
export async function updateRkd(data) {
  const res = await axios.post('/wms/servlet/server/in/edit', data);
  //if (res.data.code === '204') 
  if (res.data.code === 0) 
  {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除入库单
 * @param id 入库单id
 */
export async function removeRkd(rkdId) {
  const res = await axios.post('/wms/servlet/server/in/del', {rkdId});
  //if (res.data.code === '202') 
  if (res.data.code === 0) 
  {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}




/**
 * 审核入库单
 * @param id 入库单id
 */
 export async function finishRkd(data) {
  const res = await axios.post('/wms/servlet/server/in/finish', data);
  if (res.data.code === '212') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 取消审核入库单
 * @param id 入库单id
 */
 export async function canclefinishRkd(data) {
  const res = await axios.post('/wms/servlet/server/in/canclefinish', data);
  if (res.data.code === '214') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询入库单明细
 * @param params 查询条件
 */
 export async function listRkdMx(data) {
  const res = await axios.post('/wms/servlet/server/indictdata/getlist', data);
  if (res.data.code === '203') {
    //return res.data.data;
    return {
      list: res.data.data,
      count: res.data.count
    };
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加入库单明细
 * @param data 
 */
export async function addRkdMx(data) {
  const res = await axios.post('/wms/servlet/server/rkmx/add', data);
  if (res.data.code === '201') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改入库单明细
 * @param data 
 */
export async function updateRkdMx(data) {
  const res = await axios.post('/wms/servlet/server/rkmx/edit', data);
  if (res.data.code === '204') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除入库单明细
 * @param id 入库单明细id
 */
export async function removeRkdMx(rkmxId) {
  const res = await axios.post('/wms/servlet/server/rkmx/del', {rkmxId});
  if (res.data.code === '202') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询入库指令
 * @param params 查询条件
 */
 export async function listRkZl(data) {
  const res = await axios.post('/wms/servlet/server/rkzl/getlist', data);
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加入库指令
 * @param data 
 */
export async function addRkZl(data) {
  const res = await axios.post('/wms/servlet/server/rkzl/add', data);
  //if (res.data.code === '201')
  if (res.data.code === 0) 
  {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 添加入库指令
 * @param data 
 */
 export async function addRkZls(data) {
  const res = await axios.post('/wms/servlet/server/rkzls/add', data);
  //if (res.data.code === '201')
  if (res.data.code === 0) 
  {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改入库指令
 * @param data 
 */
export async function updateRkdZl(data) {
  const res = await axios.post('/wms/servlet/server/rkzl/edit', data);
  if (res.data.code === '204') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除入库指令
 * @param id 入库指令id
 */
export async function removeRkdZl(data) {
  const res = await axios.post('/wms/servlet/server/rkzl/del', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除入库指令
 * @param id 入库指令id
 */
 export async function removeRkdZls(data) {
  const res = await axios.post('/wms/servlet/server/rkzls/del', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 手动完成入库指令
 * @param id 入库指令id
 */
 export async function finishRkdZl(rkzlId) {
  const res = await axios.post('/wms/servlet/server/rkzl/finish', {rkzlId});
  if (res.data.code === 0) {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}



/**
 * 删除入库指令
 * @param id 入库指令id
 */
 export async function finishRkdZls(data) {
  const res = await axios.post('/wms/servlet/server/rkzls/finish', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 取消完成入库指令
 * @param id 入库指令id
 */
 export async function canclefinishRkdZl(rkzlId) {
  const res = await axios.post('/wms/servlet/server/rkzl/canclefinish', {rkzlId});
  if (res.data.code === '213') {
    return res.data.msg;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 获取供应商列表
 * @param page 
 */
export async function listGys(page) {
  const res = await axios.post('/wms/servlet/server/supplier/getlist', {
    page
  });
  if (res.data.code === '203') {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取部门列表
 * @param page 
 */
export async function listBm(page) {
  const res = await axios.post('/wms/servlet/server/department/getlist', {
    page
  });
  if (res.data.code === '203') {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取物料列表
 * @param page 
 */
 export async function listCpbh(page) {
  const res = await axios.post('/wms/servlet/server/goodsbase/getlist', {
    page
  });
  if (res.data.code === '203') {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询入库库位
 * @param params 查询条件
 */
 export async function listRkkw(data) {
  
  const res = await axios.post('/wms/servlet/server/ware/select', data);
  if (res.data.code === '203') {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}



