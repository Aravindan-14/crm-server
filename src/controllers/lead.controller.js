const leadService = require("../services/lead.service");
const { Lead } = require("../models");
const response = require("../utils/apiResponse");

exports.createLead = async (req, res) => {
  const lead = await Lead.create(req.body);
  response.success(res, "Lead created successfully", lead, 201);
};

exports.getAllLeads = async (req, res) => {
  const { page = 1, limit = 10, search = "", status = "" } = req.query;

  const data = await leadService.getLeads({
    page: Number(page),
    limit: Number(limit),
    search,
    status,
  });

  console.log(data.rows);
  

  response.success(res, "Leads fetched successfully", {
    leads: data.rows,
    total: data.count,
    page,
    limit,
  });
};

exports.getLeadCounts = async (req, res) => {

  const counts = await leadService.getStatusCounts();
  response.success(res, "Lead counts fetched", counts);
};

exports.updateLeadStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  await Lead.update({ status }, { where: { id } });
  response.success(res, "Lead status updated");
};

exports.deleteLead = async (req, res) => {
  const { id } = req.params;

  await Lead.update({ isDeleted: true }, { where: { id } });

  response.success(res, "Lead deleted successfully");
};
