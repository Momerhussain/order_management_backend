function getPagination(page, limit) {
  const currentPage = page ? parseInt(page) : 1;
  const pageSize = limit ? parseInt(limit) : 10;
  const offset = (currentPage - 1) * pageSize;
  return { limit: pageSize, offset, currentPage };
}

function getPagingData(data, currentPage, limit) {
  const { count: totalItems, rows } = data;
  const totalPages = Math.ceil(totalItems / limit);
  return { totalItems, totalPages, currentPage, data: rows };
}

module.exports = { getPagination, getPagingData };
