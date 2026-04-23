const Grievance = require('../models/Grievance');

exports.submitGrievance = async (req, res) => {
  const grievance = new Grievance({ ...req.body, user: req.user.id });
  await grievance.save(); // [cite: 10]
  res.status(201).json(grievance);
};

exports.getGrievances = async (req, res) => {
  const grievances = await Grievance.find({ user: req.user.id }); // [cite: 10]
  res.json(grievances);
};

exports.updateGrievance = async (req, res) => {
  const updated = await Grievance.findByIdAndUpdate(req.params.id, req.body, { new: true }); // [cite: 10]
  res.json(updated);
};

exports.deleteGrievance = async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id); // [cite: 10]
  res.json({ msg: "Deleted" });
};

exports.searchGrievances = async (req, res) => {
  const { title } = req.query;
  const results = await Grievance.find({ 
    user: req.user.id, 
    title: { $regex: title, $options: 'i' } // [cite: 10]
  });
  res.json(results);
};