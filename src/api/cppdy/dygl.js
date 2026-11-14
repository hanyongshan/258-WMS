import request from '@/utils/request';

export async function listcpprkd(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listcpprkd', queryParams, {
    headers: {
      class: '2700',
      method: '1'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listcpprkdmx(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listbarcode', queryParams, {
    headers: {
      class: '2700',
      method: '2'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listbarcode(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listbarcode', queryParams, {
    headers: {
      class: '2700',
      method: '3'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function resetTmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/resetTmxx', queryParams, {
    headers: {
      class: '2700',
      method: '4'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listTptm(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/listTptm', queryParams, {
    headers: {
      class: '2700',
      method: '5'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listTptmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/listTptmxx', queryParams, {
    headers: {
      class: '2700',
      method: '6'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function getCreatTpbhList(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/getCreatTpbhList', queryParams, {
    headers: {
      class: '2700',
      method: '7'
    }
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function updateTpbhList(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/updateTpbhList', queryParams, {
    headers: {
      class: '2700',
      method: '8'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function addTpbh(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/addTpbh', queryParams, {
    headers: {
      class: '2700',
      method: '9'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function updateTpbh(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/updateTpbh', queryParams, {
    headers: {
      class: '2700',
      method: '10'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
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

export async function maintianTpbhMould(data) {
  const res = await request.post('/wms/servlet/server/tptm/maintianTpbhMould', data, {
    headers: {
      class: '2700',
      method: '100'
    }
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
