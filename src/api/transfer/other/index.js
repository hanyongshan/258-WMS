import axios from '@/utils/request';

/**
 * 获取转库单
 * @param params 查询条件
 */
export async function listTransfer(data) {
  const res = await axios.post('/wms/servlet/server/transfer/getlist', data, {
    headers: {
      class: '2400',
      method: '1'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除
 * @param params 查询条件
 */
export async function transferRemove(data) {
  const res = await axios.post('/wms/servlet/server/transfer/del', data, {
    headers: {
      class: '2400',
      method: '5'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 下发任务
 * @param params 查询条件
 */
export async function transferPut(data) {
  const res = await axios.post('/wms/servlet/server/transfer/putins', data, {
    headers: {
      class: '2400',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 完成
 * @param params 查询条件
 */
export async function transferFinish(data) {
  const res = await axios.post('/wms/servlet/server/transfer/finish', data, {
    headers: {
      class: '2400',
      method: '6'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改转库指令
 * @param params 查询条件
 */
export async function transferUpdate(data) {
  const res = await axios.post('/wms/servlet/server/transfer/up', data, {
    headers: {
      class: '2400',
      method: '7'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 获取转库单
 * @param params 查询条件
 */
export async function listTransferdata(data) {
  const res = await axios.post('/wms/servlet/server/transferdata/getlist', data, {
    headers: {
      class: '2400',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 完成
 * @param params 查询条件
 */
export async function transferAdd(data) {
  const res = await axios.post('/wms/servlet/server/transfer/add', data, {
    headers: {
      class: '2400',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 完成
 * @param params 查询条件
 */
export async function listTransferKcdata(data) {
  const res = await axios.post('/wms/servlet/server/transferkcdata/getlist', data, {
    headers: {
      class: '2400',
      method: '4'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

// /**
//  * 完成
//  * @param params 查询条件
//  */
//  export async function listTransferKc(data) {
//   const res = await axios.post('/wms/servlet/server/operatekc/getlist', data,{headers: {
//     'class':'2400',
//     'method':'4'
//   }});
//   if (res.data.code === 0) {
//     return res.data;
//   }
//   return Promise.reject(new Error(res.data.message));
// }

/**
 *
 * @param params 查询条件
 */
export async function listWarehouse(data) {
  const res = await axios.post('/wms/servlet/server/warehouse/select', data, {
    headers: {
      class: '2400',
      method: '10'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 *
 * @param params 查询条件
 */
export async function listOperatekc(data) {
  const res = await axios.post('/wms/servlet/server/operatekc111/getlist', data, {
    headers: {
      class: '2400',
      method: '9'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
