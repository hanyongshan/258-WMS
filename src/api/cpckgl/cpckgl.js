import request from '@/utils/request';

export async function listckd(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/listckd', queryParams, {
    headers: {
      class: '2200',
      method: '1'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listckdmx(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/listckdmx', queryParams, {
    headers: {
      class: '2200',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function listckdmxzl(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/listckdmxzl', queryParams, {
    headers: {
      class: '2200',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function addCpckd(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/addCpckd', queryParams, {
    headers: {
      class: '2200',
      method: '4'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function modifyCpckd(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/modifyCpckd', queryParams, {
    headers: {
      class: '2200',
      method: '5'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function genCpckzl(params) {
  const res = await request.post('/wms/servlet/server/cpckd/modifyCpckd', params, {
    headers: {
      class: '2200',
      method: '6'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function maintainCkzl(params) {
  const res = await request.post('/wms/servlet/server/cpckd/maintainCkzl', params, {
    headers: {
      class: '2200',
      method: '7'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function finishCkd(params) {
  const res = await request.post('/wms/servlet/server/cpckd/finishCkd', params, {
    headers: {
      class: '2200',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function modifyOrdeleteCkd(params) {
  const res = await request.post('/wms/servlet/server/cpckd/modifyOrdeleteCkd', params, {
    headers: {
      class: '2200',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function modifyOrdeleteCkdMX(params) {
  const res = await request.post('/wms/servlet/server/cpckd/modifyOrdeleteCkdMX', params, {
    headers: {
      class: '2200',
      method: '9'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
export async function allocateRetrieveCells(params) {
  const res = await request.post('/wms/servlet/server/cpckd/allocateRetrieveCells', params, {
    headers: {
      class: '2200',
      method: '10'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listckzltm(params) {
  const res = await request.post('/wms/servlet/server/cpckd/listckzltm', params, {
    headers: {
      class: '2200',
      method: '11'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listckzltmcf(params) {
  const res = await request.post('/wms/servlet/server/cpckd/listckzltmcf', params, {
    headers: {
      class: '2200',
      method: '12'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listckzltmcfs(params) {
  const res = await request.post('/wms/servlet/server/cpckd/listckzltmcfs', params, {
    headers: {
      class: '2200',
      method: '13'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function addCpckdsy(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/addCpckdsy', queryParams, {
    headers: {
      class: '2200',
      method: '14'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function splitCpckd(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/splitCpckd', queryParams, {
    headers: {
      class: '2200',
      method: '15'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function updateCkdMxByMxbh(queryParams) {
  const res = await request.post('/wms/servlet/server/cpckd/updateCkdMxByMxbh', queryParams, {
    headers: {
      class: '2200',
      method: '16'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listnockdzl(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listnockdzl', queryParams, {
    headers: {
      class: '2200',
      method: '17'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function finishFjjl(params) {
  const res = await request.post('/wms/servlet/server/cpckd/finishFjjl', params, {
    headers: {
      class: '2200',
      method: '18'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function setPriority(params) {
  const res = await request.post('/wms/servlet/server/cpckd/setPriority', params, {
    headers: {
      class: '2200',
      method: '20'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function setStaging(params) {
  const res = await request.post('/wms/servlet/server/cpckd/setStaging', params, {
    headers: {
      class: '2200',
      method: '21'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function getBgzx(params) {
  const res = await request.post('/wms/servlet/server/cpckd/getBgzx', params, {
    headers: {
      class: '2200',
      method: '22'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function errorMessage(params) {
  const res = await request.post('/wms/servlet/server/cpckd/errorMessage', params, {
    headers: {
      class: '2200',
      method: '30'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function executeCkd(params) {
  const res = await request.post('/wms/servlet/server/cpckd/executeCkd', params, {
    headers: {
      class: '2200',
      method: '31'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function executeCkdXK(params) {
  const res = await request.post('/wms/servlet/server/cpckd/executeCkdXK', params, {
    headers: {
      class: '2200',
      method: '32'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function allocateRetrieveCells2(params) {
  const res = await request.post('/wms/servlet/server/cpckd/allocateRetrieveCells2', params, {
    headers: {
      class: '2200',
      method: '33'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function getFjkk(params) {
  const res = await request.post('/wms/servlet/server/cpckd/getFjkk', params, {
    headers: {
      class: '2200',
      method: '34'
    }
  });
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}
