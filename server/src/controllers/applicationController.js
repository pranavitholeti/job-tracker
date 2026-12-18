const Application = require('../models/Application');
const { STATUSES } = Application;
const { HttpError, asyncHandler } = require('../middleware/errorHandler');

const EDITABLE_FIELDS = ['company', 'role', 'status', 'appliedOn', 'jobUrl', 'notes'];

// Only copy fields we allow clients to set (ignores _id, createdAt, etc.)
function pickEditable(body) {
  const data = {};
  for (const key of EDITABLE_FIELDS) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  return data;
}

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

exports.list = asyncHandler(async (req, res) => {
  const { status, q } = req.query;
  const filter = {};

  if (status) {
    if (!STATUSES.includes(status)) throw new HttpError(400, `Invalid status filter: ${status}`);
    filter.status = status;
  }
  if (q) {
    const pattern = new RegExp(escapeRegex(q.trim()), 'i');
    filter.$or = [{ company: pattern }, { role: pattern }];
  }

  const applications = await Application.find(filter).sort({ appliedOn: -1, createdAt: -1 });
  res.json(applications);
});

exports.stats = asyncHandler(async (req, res) => {
  const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  rows.forEach((r) => (byStatus[r._id] = r.count));
  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);
  res.json({ total, byStatus });
});

exports.getOne = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) throw new HttpError(404, 'Application not found');
  res.json(application);
});

exports.create = asyncHandler(async (req, res) => {
  const application = await Application.create(pickEditable(req.body));
  res.status(201).json(application);
});

exports.update = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(req.params.id, pickEditable(req.body), {
    new: true,
    runValidators: true,
  });
  if (!application) throw new HttpError(404, 'Application not found');
  res.json(application);
});

exports.remove = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) throw new HttpError(404, 'Application not found');
  res.status(204).end();
});
