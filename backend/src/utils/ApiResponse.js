export class ApiResponse {
  constructor(message, data = null) {
    this.success = true;
    this.message = message;
    if (data !== null) {
      this.data = data;
    }
  }

  static send(res, statusCode, message, data = null) {
    return res.status(statusCode).json(new ApiResponse(message, data));
  }

  static paginated(res, message, items, { currentPage, limit, totalItems }) {
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));
    return res.status(200).json(
      new ApiResponse(message, {
        items,
        pagination: {
          currentPage,
          limit,
          totalItems,
          totalPages,
          hasNextPage: currentPage < totalPages,
          hasPreviousPage: currentPage > 1,
        },
      })
    );
  }
}
