const Task = require("../models/Task");

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({});
    res.status(200).json({ tasks });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

const getTask = async (req, res) => {
    try {
        const id = req.params.id
        const task  = await Task.findById(id)
        if(!task){
          res.status(404).json({ msg:'task does not exist'});
        }

         res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

const deleteTask =  async (req, res) => {
    try {
        const id = req.params.id
        const task  = await Task.findByIdAndDelete(id)
         if(!task){
          res.status(404).json({ msg:'task does not exist'});
        }
         res.status(200).json({ task });
  } catch (err) {
    res.status(404).json({ msg: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
        const id = req.params.id
        const task  = await Task.findByIdAndUpdate(id , req.body)
         if(!task){
          res.status(404).json({ msg:'task does not exist'});
        }
         res.status(200).json({ task });
  } catch (err) {
    res.status(404).json({ msg: err.message });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  deleteTask,
  updateTask,
};
