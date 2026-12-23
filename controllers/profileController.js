const profiles = require('../models/profileModel');

function getAll(req, res) {
  res.json(profiles.getAll());
}

function getOne(req, res) {
  const profile = profiles.getById(req.profileId);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });

  res.json(profile);
}

function create(req, res) {
  const profile = profiles.create(req.profile);
  res.status(201).json(profile);
}

function update(req, res) {
  const profile = profiles.update(req.profileId, req.profile);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });

  res.json(profile);
}

function remove(req, res) {
  if (!profiles.remove(req.profileId)) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json({ message: 'Profile deleted' });
}

module.exports = { getAll, getOne, create, update, remove };
