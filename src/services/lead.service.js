const { Op } = require("sequelize");
const { Lead } = require("../models");;

exports.getLeads = async ({ page, limit, search, status }) => {
  const offset = (page - 1) * limit;

  const where = {
    isDeleted: false, 
  };

  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
      { company: { [Op.iLike]: `%${search}%` } },
    ];
  }

  if (status) where.status = status;

  const { rows, count } = await Lead.findAndCountAll({
    where,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return { rows, count };
};


exports.getStatusCounts = async () => {
  const statuses = ["new", "contacted", "qualified", "closed"];

  const counts = await Promise.all(
    statuses.map((status) =>
      Lead.count({
        where: {
          status,
          isDeleted: false,
        },
      })
    )
  );

  return {
    total: counts.reduce((a, b) => a + b, 0),
    new: counts[0],
    contacted: counts[1],
    qualified: counts[2],
    closed: counts[3],
  };
};

