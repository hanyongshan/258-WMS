import request from '@/utils/request'

export async function listcpprkd(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listcpprkd', 
  queryParams,{headers: {
      'class':'2700',
      'method':'1'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function listcpprkdmx(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listbarcode', 
  queryParams,{headers: {
      'class':'2700',
      'method':'2'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}


export async function listbarcode(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/listbarcode', 
  queryParams,{headers: {
      'class':'2700',
      'method':'3'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}



export async function resetTmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/cprkd/resetTmxx', 
  queryParams,{headers: {
      'class':'2700',
      'method':'4'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


export async function listTptm(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/listTptm', 
  queryParams,{headers: {
      'class':'2700',
      'method':'5'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}



export async function listTptmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/listTptmxx', 
  queryParams,{headers: {
      'class':'2700',
      'method':'6'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}




export async function getCreatTpbhList(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/getCreatTpbhList', 
  queryParams,{headers: {
      'class':'2700',
      'method':'7'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}


export async function updateTpbhList(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/updateTpbhList', 
  queryParams,{headers: {
      'class':'2700',
      'method':'8'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


export async function addTpbh(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/addTpbh', 
  queryParams,{headers: {
      'class':'2700',
      'method':'9'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

export async function updateTpbh(queryParams) {
  const res = await request.post('/wms/servlet/server/tptm/updateTpbh', 
  queryParams,{headers: {
      'class':'2700',
      'method':'10'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

 export async function deleteTptm(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/deleteTptm', 
  queryParams,{headers: {
      'class':'2700',
      'method':'13'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 
 * @param 
 * @returns 
 */
export async function listCptmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/listCptmxx', 
  queryParams,{headers: {
      'class':'2700',
      'method':'21'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}



/**
 * 
 * @param 
 * @returns 
 */
 export async function addCptmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/addCptmxx', 
  queryParams,{headers: {
      'class':'2700',
      'method':'22'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 
 * @param 
 * @returns 
 */
export async function updateCptmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/updateCptmxx', 
  queryParams,{headers: {
      'class':'2700',
      'method':'23'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 
 * @param 
 * @returns 
 */
export async function deleteCptmxx(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/deleteCptmxx', 
  queryParams,{headers: {
      'class':'2700',
      'method':'24'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 
 * @param 
 * @returns 
 */
 export async function addCptmxx1(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/addCptmxx1', 
  queryParams,{headers: {
      'class':'2700',
      'method':'25'
    }}
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}


/**
 * 
 * @param 
 * @returns 
 */
export async function gettptmHis(queryParams) {
  const res = await request.post('/wms/servlet/server/cptmxx/listCptmxxjl', 
  queryParams,{headers: {
      'class':'2700',
      'method':'27'
    }}
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
