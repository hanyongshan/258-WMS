import request from '@/utils/request';

export async function listrkd(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listrkd', queryParams, {
    headers: {
      class: '2100',
      method: '1'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listrkdmx(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listrkdmx', queryParams, {
    headers: {
      class: '2100',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function listrkdmxzl(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listrkdmxzl', queryParams, {
    headers: {
      class: '2100',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function addCprkd(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/addCprkd', queryParams, {
    headers: {
      class: '2100',
      method: '4'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function modifyCprkd(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyCprkd', queryParams, {
    headers: {
      class: '2100',
      method: '5'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function genCprkzl(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyCprkd', params, {
    headers: {
      class: '2100',
      method: '6'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function zdzpsz(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyCprkd', params, {
    headers: {
      class: '2100',
      method: '13'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function ChangeStatus(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyCprkd', params, {
    headers: {
      class: '2100',
      method: '14'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function maintainOtherTable(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyCprkd', params, {
    headers: {
      class: '2100',
      method: '15'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function removeZdzpXx(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyCprkd', params, {
    headers: {
      class: '2100',
      method: '16'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function maintainCprkzl(params) {
  const res = await request.post('/wms/servlet/server/cprkd/maintainCprkzl', params, {
    headers: {
      class: '2100',
      method: '7'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function finishRkd(params) {
  const res = await request.post('/wms/servlet/server/cprkd/finishRkd', params, {
    headers: {
      class: '2100',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function modifyOrdeleteRkd(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyOrdeleteRkd', params, {
    headers: {
      class: '2100',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function modifyOrdeleteRkdMX(params) {
  const res = await request.post('/wms/servlet/server/cprkd/modifyOrdeleteRkdMX', params, {
    headers: {
      class: '2100',
      method: '9'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function createRkdCode(data) {
  const res = await request.post('/wms/servlet/server/cprkd/createRkdCode', data, {
    headers: {
      class: '2100',
      method: '10'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listnorkdzl(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listnorkdzl', queryParams, {
    headers: {
      class: '2100',
      method: '11'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function setPriority(params) {
  const res = await request.post('/wms/servlet/server/cpckd/setPriority', params, {
    headers: {
      class: '2100',
      method: '12'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function addCprkdzl(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/addCprkdzl', queryParams, {
    headers: {
      class: '2100',
      method: '17'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
