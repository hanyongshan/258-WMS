import request from '@/utils/request';

export async function listDmMc(queryParams) {
  const res = await request.post('/wms/servlet/server/common/listDmMc', queryParams, {
    headers: {
      class: '2022',
      method: '101'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function listBaseData(queryParams) {
  const res = await request.post('/wms/servlet/server/common/listBaseData', queryParams, {
    headers: {
      class: '2022',
      method: '108'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function listSqlData(queryParams) {
  const res = await request.post('/wms/servlet/server/common/listSqlData', queryParams, {
    headers: {
      class: '2022',
      method: '109'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function listSqlDataWithPage(queryParams) {
  const res = await request.post('/wms/servlet/server/common/listSqlDataWithPage', queryParams, {
    headers: {
      class: '2022',
      method: '112'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function getSysConfig(queryParams) {
  const res = await request.post('/wms/servlet/server/common/getSysConfig', queryParams, {
    headers: {
      class: '2022',
      method: '110'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function getSysKcxx(queryParams) {
  const res = await request.post('/wms/servlet/server/common/getSysKcxx', queryParams, {
    headers: {
      class: '2022',
      method: '111'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function getSysKcxxZC(queryParams) {
  const res = await request.post('/wms/servlet/server/common/getSysKcxxZC', queryParams, {
    headers: {
      class: '2022',
      method: '1101'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
