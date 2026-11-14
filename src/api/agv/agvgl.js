import request from '@/utils/request';

export async function listAgvTask(queryParams) {
  const res = await request.post('/wms/servlet/server/agvgl/listAgvTask', queryParams, {
    headers: {
      class: '2800',
      method: '1'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function addAgvTask(queryParams) {
  const res = await request.post('/wms/servlet/server/agvgl/addAgvTask', queryParams, {
    headers: {
      class: '2800',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function modifyAgvTask(queryParams) {
  const res = await request.post('/wms/servlet/server/agvgl/modifyAgvTask', queryParams, {
    headers: {
      class: '2800',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function finishAgvTask(params) {
  const res = await request.post('/wms/servlet/server/agvgl/finishAgvTask', params, {
    headers: {
      class: '2800',
      method: '4'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function deleteAgvTask(params) {
  const res = await request.post('/wms/servlet/server/agvgl/deleteAgvTask', params, {
    headers: {
      class: '2800',
      method: '5'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function cancelAgvTask(params) {
  const res = await request.post('/wms/servlet/server/agvgl/cancelAgvTask', params, {
    headers: {
      class: '2800',
      method: '6'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listAgvTaskHis(queryParams) {
  const res = await request.post('/wms/servlet/server/agvgl/listAgvTask', queryParams, {
    headers: {
      class: '2800',
      method: '7'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
